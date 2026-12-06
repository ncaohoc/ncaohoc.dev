---
title: "Bevy"
description: "Làm game bằng Rust với Bevy 0.20: ECS, schedule, query, message và observer, input, asset 2D/3D, UI, state, scene BSN, shader WESL, build WASM và bảng tra nhanh từ Unity sang Bevy."
date: 2026-12-05
tags: [Bevy, Rust, Game Engine, ECS]
---

## Tổng quan

Cheatsheet này viết cho **Bevy 0.20** (phát hành 08/10/2026) — bản ổn định mới nhất tính đến ngày soạn. Chỗ nào API 0.20 khác 0.19 đều ghi chú rõ «0.20», nên ai còn ở 0.19 vẫn dùng được. Bevy ra bản breaking khoảng 3–4 tháng một lần, nên khi lên bản mới hãy đọc Migration Guide tương ứng.

- **Bevy là gì:** game engine mã nguồn mở, viết bằng Rust, data-driven, xoay quanh kiến trúc **ECS** (Entity–Component–System). Không có editor chính thức; mọi thứ viết bằng code.
- **Điểm mạnh:** ECS song song hoá tự động, compile-time safety của Rust, modular (mọi tính năng là Plugin), hot-reload asset, chạy được native + WASM.
- **Điểm yếu:** API còn thay đổi giữa các bản, chưa có editor, hệ sinh thái crate thường trễ 1–4 tuần sau mỗi bản Bevy mới.

**Cách dùng tài liệu:** đọc lướt các mục 1–10 để có "bản đồ" (đủ làm một game 2D hoàn chỉnh), mục 11–14 khi cần đào sâu, mục 16 để tra nhanh khi chuyển từ Unity.

Các thay đổi lớn gần đây cần biết (dễ gặp code cũ trên mạng):

| Bản | Thay đổi đáng nhớ |
| --- | --- |
| 0.20 (10/2026) | Shader chuyển sang **WESL** (`.wesl`, `import ...;`), cú pháp BSN mới (`@scene`, `--`), event `Ready`, `On<Add<T>>` thay `On<Add, T>`, `Pointer<Press>` → `PointerPress`, `Interaction` bị deprecated (dùng `Hovered`/`Pressed`), đơn vị `Val::Em/Rem`, `PanOrbitCamera`, ràng buộc thứ tự yếu `after_weak`, `despawn_all`, exclusive system gộp vào system thường |
| 0.19 (06/2026) | Scene mới BSN (`bsn!`), `TextFont.font_size` thành `FontSize::Px(..)`, `shadows_enabled` → `shadow_maps_enabled`, Resource giờ là Component trên entity singleton, observer có `.run_if`, `commands.delayed()` |
| 0.18 (01/2026) | Camera controller có sẵn (fly/pan), `RenderTarget` thành component riêng của camera |
| 0.17 (09/2025) | Tách `Event` (observer) và `Message` (buffered, `MessageReader/Writer`), observer dùng `On<T>`, `StateScoped` → `DespawnOnExit` |
| 0.16 | Relationships (`ChildOf`), `children![]`, system trả `Result`, `query.single()` trả `Result`, despawn mặc định đệ quy |
| 0.15 | Required components thay Bundle (`Sprite`, `Camera2d`, `Mesh3d`… spawn trực tiếp) |

Code trên mạng còn dùng `SpriteBundle`, `Camera2dBundle`, `EventReader`, `Trigger<T>` là **code cũ (≤0.16)**. Code dùng `On<Add, T>`, `Pointer<Click>`, shader `.wgsl` với `#import` là cú pháp **0.17–0.19**, cần đổi khi lên 0.20.

> **Mẹo:** ghim đúng phiên bản trong Cargo.toml (`bevy = "0.20"`) và khi tìm tài liệu trên mạng, luôn thêm số phiên bản vào từ khoá (vd. "bevy 0.20 observer").
>
> **Lưu ý:** đừng nâng Bevy giữa chừng một game jam hay một milestone — mỗi bản lên thường mất 0,5–2 ngày sửa code và chờ crate cộng đồng cập nhật.

## 1. Cài đặt & dự án đầu tiên

Chỉ cần Rust stable mới nhất (Bevy giữ MSRV sát bản stable) và vài thư viện hệ thống trên Linux.

1. Cài Rust: `rustup update stable` (hoặc cài mới từ rustup.rs).
2. Windows: cài **Visual Studio Build Tools** (C++). Linux: `libasound2-dev libudev-dev pkg-config` (+ `libwayland-dev libxkbcommon-dev` nếu dùng Wayland).
3. Tạo dự án: `cargo new my_game && cd my_game && cargo add bevy`.
4. Chạy: `cargo run` (lần đầu compile lâu 2–5 phút, các lần sau nhanh).

### Cargo.toml khuyến nghị

```toml
[package]
name = "my_game"
version = "0.1.0"
edition = "2024"

[dependencies]
bevy = "0.20"

# Code của mình compile nhẹ (debug nhanh), dependency tối ưu cao (game chạy mượt)
[profile.dev]
opt-level = 1

[profile.dev.package."*"]
opt-level = 3

# Build phát hành
[profile.release]
codegen-units = 1
lto = "thin"

# Build web nhỏ gọn
[profile.wasm-release]
inherits = "release"
opt-level = "s"
strip = "debuginfo"
```

### Tăng tốc compile khi dev

- **Dynamic linking** (không dùng khi build release): `cargo run --features bevy/dynamic_linking`.
- **Linker nhanh:** `lld` hoặc `mold` (Linux), `rust-lld` (Windows) — cấu hình trong `.cargo/config.toml`.
- **Tắt feature không dùng:** `bevy = { version = "0.20", default-features = false, features = ["2d"] }` — xem danh sách feature collection trên docs.rs.
- Dùng `cargo check` / rust-analyzer thay vì `cargo run` khi chỉ cần kiểm tra lỗi.

### Hello Bevy

```rust
use bevy::prelude::*;

fn main() {
    App::new()
        .add_plugins(DefaultPlugins)          // window, render, input, audio, asset...
        .add_systems(Startup, setup)         // chạy 1 lần
        .add_systems(Update, hello)          // chạy mỗi frame
        .run();
}

fn setup(mut commands: Commands) {
    commands.spawn(Camera2d);
    commands.spawn((
        Sprite::from_color(Color::srgb(0.2, 0.7, 1.0), Vec2::splat(64.0)),
        Transform::from_xyz(0.0, 0.0, 0.0),
    ));
}

fn hello(time: Res<Time>) {
    info!("elapsed: {:.2}s", time.elapsed_secs());
}
```

### Cấu hình cửa sổ

```rust
App::new()
    .add_plugins(
        DefaultPlugins
            .set(WindowPlugin {
                primary_window: Some(Window {
                    title: "My Game".into(),
                    resolution: (1280, 720).into(),
                    present_mode: bevy::window::PresentMode::AutoVsync,
                    ..default()
                }),
                ..default()
            })
            // Pixel art: không làm mờ texture
            .set(ImagePlugin::default_nearest()),
    )
    .run();
```

Cấu trúc thư mục chuẩn: `src/` (code), `assets/` (ảnh, âm thanh, font, shader — đường dẫn trong `asset_server.load("...")` tính từ đây).

> **Mẹo:** dùng `bacon` (cargo install bacon) để check/clippy liên tục ở một terminal riêng; đặt `"rust-analyzer.cargo.targetDir": true` trong VS Code để rust-analyzer không khoá thư mục `target` khi bạn `cargo run`.
>
> **Lưu ý:** `dynamic_linking` chỉ dùng khi dev — build release mà còn bật nó thì file chạy sẽ phụ thuộc thư viện động và không chạy được trên máy khác.

## 2. Tư duy ECS

ECS tách **dữ liệu** (Component) khỏi **hành vi** (System); Entity chỉ là một ID gắn các component lại với nhau. Không có class kế thừa, không có `MonoBehaviour.Update()` trên từng object.

| Khái niệm | Là gì | Tương đương Unity |
| --- | --- | --- |
| Entity | ID (u32 index + generation) | GameObject (nhưng rỗng) |
| Component | struct dữ liệu thuần | field của MonoBehaviour |
| System | hàm Rust xử lý mọi entity khớp điều kiện | `Update()` nhưng chạy 1 lần cho tất cả |
| Resource | dữ liệu toàn cục duy nhất | Singleton / ScriptableObject |
| Query | "lấy mọi entity có A và B" | `FindObjectsOfType` nhưng cực nhanh |
| Commands | hàng đợi thao tác spawn/despawn/insert | `Instantiate`, `Destroy`, `AddComponent` |
| Plugin | gói system + resource + config | Package / module |

```mermaid
flowchart LR
  subgraph W["World"]
    E1["Entity 1: Player + Transform + Health"]
    E2["Entity 2: Enemy + Transform + Health"]
    E3["Entity 3: Enemy + Transform + Health + Stunned"]
    R[("Resources: Score, Time")]
  end
  S1["System move_player - Query With Player"] -->|ghi Transform| E1
  S2["System enemy_ai - Query With Enemy, Without Stunned"] -->|ghi Transform| E2
  S2 -.->|bị lọc bỏ| E3
  S3["System update_hud - Res Score"] -->|đọc| R
```

System không "sở hữu" entity nào: mỗi frame nó hỏi World "đưa tôi mọi entity có A, B, không có C" — thêm/bớt component là đổi hành vi của entity.

### Component

```rust
#[derive(Component)]
struct Player;                         // marker component (không dữ liệu)

#[derive(Component, Default)]
struct Health(f32);                    // newtype

#[derive(Component)]
struct Velocity { x: f32, y: f32 }

// Required components: spawn Player tự kèm Health(100) và Transform
#[derive(Component)]
#[require(Health(100.0), Transform, Velocity { x: 0.0, y: 0.0 })]
struct Enemy;
```

### Spawn entity

```rust
fn spawn(mut commands: Commands) {
    // Tuple các component (thay cho Bundle cũ)
    let id: Entity = commands.spawn((
        Player,
        Health(100.0),
        Velocity { x: 0.0, y: 0.0 },
        Transform::from_xyz(0.0, 0.0, 0.0),
        Name::new("Hero"),             // hiện trong inspector/log
    )).id();

    commands.spawn(Enemy);            // tự có Health, Transform, Velocity
}
```

### System

System là hàm bình thường; tham số (system param) cho Bevy biết nó cần đọc/ghi gì, nhờ đó scheduler chạy song song các system không xung đột.

```rust
fn movement(time: Res<Time>, mut q: Query<(&mut Transform, &Velocity)>) {
    for (mut tf, vel) in &mut q {
        tf.translation.x += vel.x * time.delta_secs();
        tf.translation.y += vel.y * time.delta_secs();
    }
}
```

- `&T` = đọc, `&mut T` = ghi. Hai system cùng ghi `Transform` sẽ không chạy song song.
- Tối đa \~16 tham số mỗi system (dùng tuple lồng hoặc `#[derive(SystemParam)]` khi cần nhiều hơn).
- Bundle tự định nghĩa vẫn dùng được: `#[derive(Bundle)] struct PlayerBundle { .. }`, nhưng ưu tiên `#[require]`.

### Quy tắc tư duy

- Component nhỏ, đơn nhiệm (Health, Speed, Damage) → dễ tái dùng giữa Player/Enemy.
- Logic nằm trong system, không nằm trong `impl` của component (method tiện ích nhỏ thì được).
- Dùng **marker component** (`Player`, `Enemy`, `Bullet`) để lọc query.
- Trạng thái toàn cục (score, config) → Resource.

> **Mẹo:** thiết kế bằng câu hỏi "entity này có những dữ liệu gì?" trước, rồi mới hỏi "system nào xử lý chúng?". Muốn bật/tắt một hành vi → thêm/bớt marker component thay vì dùng biến `bool`.
>
> **Lưu ý:** `Entity` là ID có generation; sau khi despawn, ID cũ trở nên không hợp lệ. Khi lưu `Entity` trong component (target, owner), luôn kiểm tra bằng `query.get(e)` thay vì giả định nó còn sống.

## 3. App, Plugin, Schedule & thứ tự system

Mọi tính năng nên đóng gói thành Plugin; `main.rs` chỉ ghép các plugin lại.

### Plugin

```rust
pub struct PlayerPlugin;

impl Plugin for PlayerPlugin {
    fn build(&self, app: &mut App) {
        app.init_resource::<Score>()
           .add_message::<PlayerDied>()
           .add_systems(Startup, spawn_player)
           .add_systems(Update, (move_player, shoot).chain());
    }
}

// main.rs
App::new().add_plugins((DefaultPlugins, PlayerPlugin, EnemyPlugin)).run();

// Plugin dạng hàm (gọn hơn)
pub fn ui_plugin(app: &mut App) {
    app.add_systems(Startup, setup_ui);
}
```

### Các schedule chính (thứ tự chạy)

1. `PreStartup` → `Startup` → `PostStartup` — chạy 1 lần khi app khởi động.
2. Mỗi frame: `First` → `PreUpdate` (input được cập nhật) → `RunFixedMainLoop` (chứa `FixedUpdate`, có thể chạy 0..n lần/frame) → `Update` (logic game của bạn) → `PostUpdate` (propagate Transform, UI layout) → `Last`.
3. `OnEnter(state)` / `OnExit(state)` / `OnTransition` — chạy khi đổi State (mục 10).

```mermaid
flowchart TD
  A[PreStartup] --> B[Startup] --> C[PostStartup] --> F
  subgraph Frame["Mỗi frame"]
    F[First] --> PU["PreUpdate - cập nhật input"]
    PU --> ST["StateTransition - OnExit / OnEnter"]
    ST --> FX{"Đủ thời gian cho 1 bước fixed?"}
    FX -->|có| FU["FixedUpdate - physics, 64 Hz"]
    FU --> FX
    FX -->|không| U["Update - gameplay của bạn"]
    U --> PO["PostUpdate - propagate Transform, UI layout"]
    PO --> L[Last]
  end
  L -->|frame kế tiếp| F
```

`FixedUpdate` có thể chạy 0, 1 hoặc nhiều lần trong một frame tuỳ FPS — đó là lý do không đọc `just_pressed` trong đó.

- **Physics, logic cần deterministic** → `FixedUpdate` (mặc định 64 Hz). Đổi tần số: `app.insert_resource(Time::<Fixed>::from_hz(60.0))`.
- **Đọc input, camera, gameplay thông thường** → `Update`.

### Thứ tự system

Mặc định các system trong cùng schedule **không có thứ tự** (chạy song song khi có thể).

```rust
app.add_systems(Update, (
    input,
    movement.after(input),
    collision.after(movement).before(damage),
    damage,
));

// chain = chạy tuần tự theo thứ tự trong tuple
app.add_systems(Update, (input, movement, collision, damage).chain());
```

**0.20 – ràng buộc yếu:** `after_weak`, `before_weak`, `chain_weak` chỉ ép thứ tự khi hai system thực sự truy cập xung đột dữ liệu; không xung đột thì vẫn được chạy song song. Commands và exclusive system vẫn giữ thứ tự chặt.

```rust
app.add_systems(Update, (apply_velocity, clamp_to_arena, update_minimap).chain_weak());
```

Bắt bug thứ tự: với feature `debug`, `ScheduleBuildSettings::shuffle_seed` xáo trộn thứ tự các system không ràng buộc — bug "lệch 1 frame" sẽ lộ ra ngay thay vì ngẫu nhiên.

### SystemSet – nhóm system

```rust
#[derive(SystemSet, Debug, Clone, PartialEq, Eq, Hash)]
enum GameSet { Input, Movement, Combat }

app.configure_sets(Update, (GameSet::Input, GameSet::Movement, GameSet::Combat).chain())
   .add_systems(Update, read_keys.in_set(GameSet::Input))
   .add_systems(Update, (move_player, move_enemy).in_set(GameSet::Movement));
```

### Run condition

```rust
use bevy::input::common_conditions::input_just_pressed;
use bevy::time::common_conditions::on_timer;
use std::time::Duration;

app.add_systems(Update, (
    pause_menu.run_if(input_just_pressed(KeyCode::Escape)),
    spawn_enemy.run_if(on_timer(Duration::from_secs(2))),
    gameplay.run_if(in_state(GameState::Playing)),
    update_hud.run_if(resource_changed::<Score>),
    debug_draw.run_if(|cfg: Res<DebugConfig>| cfg.enabled),   // closure
    boss_ai.run_if(any_with_component::<Boss>),
));

// Kết hợp: .and(), .or(), not(...)
foo.run_if(in_state(GameState::Playing).and(not(resource_exists::<Paused>)))
```

### System trả về Result

```rust
fn follow_player(
    player: Query<&Transform, With<Player>>,
    mut cam: Query<&mut Transform, (With<Camera2d>, Without<Player>)>,
) -> Result {
    let p = player.single()?;          // lỗi nếu 0 hoặc >1 entity
    cam.single_mut()?.translation = p.translation;
    Ok(())
}
```

Lỗi trả về đi qua error handler toàn cục (mặc định: panic); có thể thay handler để chỉ log cảnh báo. **0.20:** panic trong system, command và observer cũng được bắt thành lỗi và gửi tới `FallbackErrorHandler` (mặc định vẫn panic lại); thêm ngữ cảnh cho lỗi bằng `.context("...")` / `.with_context(..)` (trait `ContextExt`), kể cả trên `Option`.

> **Mẹo:** mỗi tính năng một thư mục + một Plugin (`player/mod.rs`, `enemy/mod.rs`, `ui/mod.rs`); `main.rs` chỉ còn vài dòng `add_plugins`. Khi project lớn, dùng `SystemSet` chung (Input → Logic → Visual) để mọi plugin xếp vào cùng một trục thứ tự.
>
> **Lưu ý:** hai system không ràng buộc thứ tự có thể đổi thứ tự giữa các lần chạy → bug "lệch 1 frame" khó tái hiện. Khi một system phụ thuộc kết quả của system khác, luôn ghi rõ `.after()` hoặc `.chain()`.

## 4. Query, Resource, Commands

Ba system param dùng nhiều nhất: `Query` đọc/ghi component, `Res/ResMut` đọc/ghi dữ liệu toàn cục, `Commands` thay đổi cấu trúc world.

### Query cơ bản

```rust
Query<&Transform>                              // đọc 1 component
Query<(&mut Transform, &Velocity)>             // nhiều component
Query<(Entity, &Health)>                       // kèm ID entity
Query<Option<&Shield>>                         // component có thể không có
Query<&Transform, With<Player>>                // filter: có Player
Query<&Transform, (With<Enemy>, Without<Dead>)>// nhiều filter = AND
Query<&Transform, Or<(With<Enemy>, With<Boss>)>>
Query<(Entity, &Health), Changed<Health>>      // chỉ cái vừa đổi
Query<Entity, Added<Player>>                   // vừa được thêm
Query<Has<Stunned>>                            // bool có/không
```

### Duyệt & truy cập

```rust
for (tf, vel) in &q { }                  // đọc
for (mut tf, vel) in &mut q { }          // ghi
q.iter().count();
q.get(entity)?;                          // 1 entity cụ thể
q.get_mut(entity)?;
let tf = q.single()?;                    // đúng 1 entity
q.is_empty();
q.iter_combinations::<2>()               // mọi cặp (A,B) – va chạm đơn giản
q.par_iter_mut().for_each(|(mut tf, v)| { /* song song */ });
```

### Single & Populated (tiện hơn single()?)

```rust
// System tự BỎ QUA nếu không có đúng 1 Player – không cần ?
fn hud(player: Single<&Health, With<Player>>) {
    info!("HP {}", player.0);
}
// Bỏ qua nếu query rỗng
fn enemies_ai(q: Populated<&mut Transform, With<Enemy>>) { }
```

### Xung đột borrow (lỗi B0001)

Hai query cùng truy cập `&mut Transform` có thể trùng entity → Bevy panic. Cách sửa: thêm `Without<>` để chứng minh tách rời, hoặc dùng `ParamSet` (mục 12).

```rust
fn cam_follow(
    p: Single<&Transform, With<Player>>,
    mut c: Single<&mut Transform, (With<Camera2d>, Without<Player>)>,
) { c.translation = p.translation; }
```

### Resource

```rust
#[derive(Resource, Default)]
struct Score(u32);

#[derive(Resource)]
struct GameConfig { spawn_rate: f32 }

app.init_resource::<Score>()                            // dùng Default
   .insert_resource(GameConfig { spawn_rate: 1.5 });

fn add_point(mut score: ResMut<Score>) { score.0 += 1; }
fn show(score: Res<Score>) { if score.is_changed() { /* ... */ } }
fn maybe(cfg: Option<Res<GameConfig>>) { }             // có thể chưa tồn tại

// Từ Commands
commands.insert_resource(Score(0));
commands.remove_resource::<Score>();
```

Từ 0.19, Resource được lưu như component trên một entity singleton (hỗ trợ hook, observer). API `Res/ResMut` không đổi; nhưng một type không được derive cả `Component` lẫn `Resource`.

Resource có sẵn hay dùng: `Time`, `ButtonInput<KeyCode>`, `ButtonInput<MouseButton>`, `AssetServer`, `Assets<T>`, `State<S>`, `NextState<S>`, `ClearColor`, `GlobalAmbientLight`.

### Commands

Commands được xếp hàng và áp dụng ở điểm đồng bộ (sync point) sau system — thay đổi chưa thấy ngay trong cùng system.

```rust
let e = commands.spawn((Enemy, Transform::default())).id();
commands.entity(e).insert(Stunned);          // thêm/ghi đè component
commands.entity(e).remove::<Stunned>();
commands.entity(e).despawn();                // despawn cả con (đệ quy)
commands.entity(e).try_despawn();            // không cảnh báo nếu đã mất
commands.spawn_batch((0..100).map(|i| (Enemy, Transform::from_xyz(i as f32, 0.0, 0.0))));

// 0.19: command trì hoãn
commands.delayed().secs(1.0).spawn(Explosion);
```

**0.20:** xoá hàng loạt theo filter bằng `despawn_all::<F>()` (vd. `With<Bullet>`), nhanh hơn khoảng 1,3–1,7× so với vòng lặp despawn từng entity.

Cần thay đổi ngay lập tức → exclusive system với `&mut World` (mục 12).

> **Mẹo:** dùng `Single<..>` cho thứ chỉ có một (player, camera, window) — system tự bỏ qua khi chưa có, không cần `unwrap`. Dùng `Query::get(entity)` khi đã có ID cụ thể (từ event, từ component target).
>
> **Lưu ý:** entity vừa `commands.spawn` chưa xuất hiện trong query của chính system đó; `ResMut<T>` khiến mọi system dùng `T` không chạy song song — chỉ xin `ResMut` khi thật sự ghi.

## 5. Message, Event & Observer

Từ 0.17 Bevy có hai cơ chế giao tiếp tách biệt: **Message** (hàng đợi, đọc theo lô mỗi frame) và **Event + Observer** (phản ứng tức thì, giống callback).

|  | Message | Event + Observer |
| --- | --- | --- |
| Khi nào chạy | System đọc ở lượt chạy kế tiếp | Ngay khi trigger (tại sync point của Commands) |
| Hợp với | Lượng lớn, xử lý theo lô (damage hàng trăm viên đạn) | Phản ứng một lần (chết, nhặt đồ, click UI, game over) |
| API | `MessageWriter` / `MessageReader` | `commands.trigger(..)` / `On<E>` |
| Unity tương đương | Hàng đợi sự kiện tự viết | `UnityEvent`, C# `event` |

```mermaid
sequenceDiagram
  participant Gun as System shoot
  participant Q as Hàng đợi Message Hit
  participant Dmg as System apply_damage
  participant Cmd as Commands
  participant Obs as Observer On Died
  Gun->>Q: writer.write(Hit) - frame N
  Note over Q: giữ tối đa 2 frame
  Dmg->>Q: reader.read() - frame N hoặc N+1
  Dmg->>Cmd: commands.trigger(Died)
  Cmd->>Obs: chạy ngay tại sync point
  Obs->>Cmd: spawn hiệu ứng nổ, cộng điểm
```

Mẫu phổ biến: sự kiện số lượng lớn đi qua Message, kết quả hiếm và quan trọng (chết, lên cấp) bắn ra bằng `trigger` cho observer xử lý.

### Message (buffered)

```rust
#[derive(Message)]
struct PlayerDied { score: u32 }

app.add_message::<PlayerDied>();

fn check_death(q: Query<&Health, With<Player>>, mut w: MessageWriter<PlayerDied>) {
    for hp in &q {
        if hp.0 <= 0.0 { w.write(PlayerDied { score: 10 }); }
    }
}

fn on_death(mut r: MessageReader<PlayerDied>) {
    for msg in r.read() { info!("died with {}", msg.score); }
}
```

Message sống 2 frame; reader phải chạy mỗi frame, hoặc dùng `.run_if(on_message::<PlayerDied>)`.

### Event toàn cục + Observer

```rust
#[derive(Event)]
struct GameOver;

app.add_observer(|_ev: On<GameOver>, mut next: ResMut<NextState<GameState>>| {
    next.set(GameState::GameOver);
});

fn some_system(mut commands: Commands) {
    commands.trigger(GameOver);
}
```

### EntityEvent – event nhắm vào 1 entity

```rust
#[derive(EntityEvent)]
struct Damage { entity: Entity, amount: f32 }

// Observer gắn riêng cho entity này
commands.spawn((Enemy, Health(50.0)))
    .observe(|ev: On<Damage>, mut q: Query<&mut Health>| {
        if let Ok(mut hp) = q.get_mut(ev.entity) { hp.0 -= ev.amount; }
    });

// Bắn event
commands.trigger(Damage { entity: target, amount: 10.0 });
```

- Lan truyền lên cha (kiểu DOM bubbling): `#[entity_event(propagate, auto_propagate)]`, dừng bằng `ev.propagate(false)`.
- Observer có thể dùng mọi system param (Query, Res, Commands…).
- 0.19: `app.add_observer(on_damage.run_if(|p: Res<Paused>| !p.0))`.

### Lifecycle event (thay cho Added/RemovedComponents khi cần phản ứng ngay)

```rust
// 0.20: On<Add<Enemy>>   (0.17–0.19 viết On<Add, Enemy>)
app.add_observer(|add: On<Add<Enemy>>, mut count: ResMut<EnemyCount>| {
    count.0 += 1;   // add.entity = entity vừa được thêm Enemy
});
app.add_observer(|rm: On<Remove<Enemy>>, mut count: ResMut<EnemyCount>| {
    count.0 -= 1;
});
```

Các loại: `Add` (lần đầu thêm), `Insert` (mỗi lần insert), `Replace` (trước khi bị ghi đè/xoá), `Remove`, `Despawn`.

### Picking (click/hover chuột lên entity)

```rust
// 0.20: PointerPress   (0.19: On<Pointer<Press>>)
commands.spawn((Sprite::from_image(img), Pickable::default()))
    .observe(|press: On<PointerPress>| {
        info!("pressed {} at {:?}", press.entity, press.pointer.position);
    });

// Handler dùng chung cho mọi loại pointer event
fn log_pointer<E: PointerEvent>(ev: On<E>) { /* ... */ }
```

Các pointer event khác (click, over, out, drag…) cũng chuyển từ dạng `Pointer<X>` sang type riêng; migration guide chỉ nêu ví dụ `PointerPress`, nên tra tên chính xác trên docs.rs trước khi dùng.

Sprite cần plugin `SpritePickingPlugin` (có trong DefaultPlugins tùy feature); mesh 3D dùng `MeshPickingPlugin`; UI tự có picking.

### Ready – khi cả cây entity đã spawn xong (0.20)

`Ready` bắn từ dưới lên (con trước, cha sau) khi một entity và toàn bộ con cháu của nó đã spawn đầy đủ — chỗ an toàn để tìm entity con, gắn thêm component hay bắt đầu animation.

```rust
fn level() -> impl Scene {
    bsn! {
        Level
        on(|ready: On<Ready>| {
            info!("Level và mọi entity con đã sẵn sàng");
        })
    }
}
```

> **Mẹo:** observer gắn theo entity (`.observe(..)`) thay được rất nhiều `if` kiểm tra loại — mỗi loại kẻ địch có thể phản ứng với `Damage` theo cách riêng.
>
> **Lưu ý:** Message không được đọc sau 2 frame sẽ mất (vd. reader bị chặn bởi `run_if`). Observer trigger lẫn nhau có thể tạo vòng lặp vô hạn — đặt điều kiện dừng rõ ràng.

## 6. Hierarchy, Relationships, Transform, Time

Cha–con trong Bevy là một **relationship**: con giữ `ChildOf(parent)`, cha tự có `Children`. Transform của con là tương đối với cha.

```mermaid
flowchart TD
  P["Player - local (100, 0) - world (100, 0)"] --> B["Body sprite - local (0, 0) - world (100, 0)"]
  P --> W["Weapon - local (16, 0) - world (116, 0)"]
  W --> M["Muzzle - local (8, 0) - world (124, 0)"]
```

Di chuyển Player là cả cây đi theo; `GlobalTransform` (world) của mỗi con = Transform cha × Transform con, được tính lại ở `PostUpdate`.

### Spawn cha–con

```rust
// Cách gọn nhất: children! macro
commands.spawn((
    Player,
    Transform::default(),
    children![
        (Sprite::from_image(body), Transform::default()),
        (Weapon, Transform::from_xyz(16.0, 0.0, 0.1)),
    ],
));

// Cách động
commands.spawn(Player).with_children(|p| {
    p.spawn(Weapon);
});
commands.entity(child).insert(ChildOf(parent));     // gắn sau
commands.entity(parent).add_child(child);
commands.entity(child).remove::<ChildOf>();         // tách khỏi cha
```

### Duyệt hierarchy

```rust
fn q(parents: Query<&Children>, childs: Query<&ChildOf>) {
    for children in &parents { for c in children.iter() { /* c: Entity */ } }
    for child_of in &childs { let p = child_of.parent(); }
}
// Mọi hậu duệ / tổ tiên
parents.iter_descendants(root);
childs.iter_ancestors(entity);
```

Relationship tự định nghĩa (vd. đơn vị thuộc đội, bám theo mục tiêu):

```rust
#[derive(Component)]
#[relationship(relationship_target = Squad)]
struct MemberOf(Entity);

#[derive(Component)]
#[relationship_target(relationship = MemberOf)]
struct Squad(Vec<Entity>);
```

### Transform

- `Transform` = local (translation `Vec3`, rotation `Quat`, scale `Vec3`). `GlobalTransform` = world, được tính ở `PostUpdate` — đọc trong `Update` sẽ trễ 1 frame.
- 2D: trục Y hướng lên, Z dùng để xếp lớp vẽ (Z lớn vẽ trên). Đơn vị = pixel với camera mặc định.

```rust
Transform::from_xyz(1.0, 2.0, 0.0)
    .with_rotation(Quat::from_rotation_z(std::f32::consts::FRAC_PI_4))
    .with_scale(Vec3::splat(2.0));
Transform::from_xyz(5.0, 5.0, 5.0).looking_at(Vec3::ZERO, Vec3::Y);  // 3D

tf.translation += Vec3::X * speed * dt;
tf.rotate_z(1.0 * dt);
tf.rotate_y(1.0 * dt);
let forward = tf.forward();          // Dir3, -Z trong 3D
let up = tf.up();                    // dùng cho 2D: hướng "mặt trước"
tf.look_at(target, Vec3::Y);
```

Toán học (glam, có trong prelude): `Vec2/Vec3/Quat/Mat4`, `a.distance(b)`, `v.normalize_or_zero()`, `a.lerp(b, t)`, `v.length()`, `v.extend(z)`, `v.truncate()`, `Dir2/Dir3`, hình học `Rect`, `Circle`, `Cuboid`.

### Time

```rust
fn sys(time: Res<Time>) {
    let dt = time.delta_secs();        // giây từ frame trước (f32)
    let t = time.elapsed_secs();       // tổng giây từ khi chạy
}
// Trong FixedUpdate, Res<Time> tự trả về thời gian fixed
// Slow-motion / pause
fn slowmo(mut t: ResMut<Time<Virtual>>) { t.set_relative_speed(0.25); }
fn pause(mut t: ResMut<Time<Virtual>>) { t.pause(); }
```

### Timer

```rust
#[derive(Component)]
struct ShootCooldown(Timer);

commands.spawn(ShootCooldown(Timer::from_seconds(0.3, TimerMode::Once)));

fn tick(time: Res<Time>, mut q: Query<&mut ShootCooldown>) {
    for mut cd in &mut q {
        cd.0.tick(time.delta());
        if cd.0.just_finished() { /* bắn được */ }
    }
}
// Timer lặp: TimerMode::Repeating. Reset: timer.reset(). Tiến độ: timer.fraction()
```

Cần chạy sau X giây một lần → `commands.delayed().secs(x)` (0.19) hoặc `run_if(on_timer(..))` cho việc lặp lại.

> **Mẹo:** cần vị trí world của đầu nòng súng để spawn đạn → đọc `GlobalTransform` của entity con; cần timer cho nhiều entity → đặt Timer trong component, không dùng một Resource chung.
>
> **Lưu ý:** `GlobalTransform` đọc trong `Update` là giá trị frame trước; scale âm hoặc không đều ở cha làm méo con khi xoay; despawn cha là xoá luôn toàn bộ con.

## 7. Input, Window & Camera

Input được cập nhật trong `PreUpdate`, nên đọc trong `Update` là luôn mới nhất. Với `FixedUpdate`, `just_pressed` có thể bị lỡ hoặc lặp — hãy đọc input ở `Update` rồi ghi vào component/resource.

### Bàn phím & chuột

```rust
fn input(
    keys: Res<ButtonInput<KeyCode>>,
    mouse: Res<ButtonInput<MouseButton>>,
    motion: Res<AccumulatedMouseMotion>,      // delta chuột trong frame
    scroll: Res<AccumulatedMouseScroll>,
) {
    if keys.pressed(KeyCode::KeyW) { }        // đang giữ
    if keys.just_pressed(KeyCode::Space) { }  // vừa nhấn frame này
    if keys.just_released(KeyCode::ShiftLeft) { }
    if keys.any_pressed([KeyCode::ArrowUp, KeyCode::KeyW]) { }
    if mouse.just_pressed(MouseButton::Left) { }
    let d: Vec2 = motion.delta;
    let wheel = scroll.delta.y;
}

// Hướng di chuyển 8 hướng
let mut dir = Vec2::ZERO;
if keys.pressed(KeyCode::KeyA) { dir.x -= 1.0; }
if keys.pressed(KeyCode::KeyD) { dir.x += 1.0; }
if keys.pressed(KeyCode::KeyS) { dir.y -= 1.0; }
if keys.pressed(KeyCode::KeyW) { dir.y += 1.0; }
let dir = dir.normalize_or_zero();
```

### Gamepad

```rust
fn pad(gamepads: Query<&Gamepad>) {
    for gp in &gamepads {
        if gp.just_pressed(GamepadButton::South) { /* A / X */ }
        let stick: Vec2 = gp.left_stick();
    }
}
```

Rebinding, action mapping: dùng crate `leafwing-input-manager` hoặc `bevy_enhanced_input` (mục 15).

### Window & con trỏ

```rust
use bevy::window::PrimaryWindow;

fn cursor_to_world(
    window: Single<&Window, With<PrimaryWindow>>,
    cam: Single<(&Camera, &GlobalTransform)>,
) -> Result {
    let (camera, cam_tf) = *cam;
    if let Some(screen) = window.cursor_position() {
        let world: Vec2 = camera.viewport_to_world_2d(cam_tf, screen)?;
        // 3D: camera.viewport_to_world(cam_tf, screen)? -> Ray3d
    }
    Ok(())
}

// Đổi chế độ cửa sổ / ẩn con trỏ
fn fullscreen(mut w: Single<&mut Window, With<PrimaryWindow>>) {
    w.mode = bevy::window::WindowMode::BorderlessFullscreen(MonitorSelection::Current);
}
```

### Camera 2D

```rust
commands.spawn((
    Camera2d,
    Projection::Orthographic(OrthographicProjection {
        scale: 0.5,                         // < 1 = zoom in
        ..OrthographicProjection::default_2d()
    }),
));
app.insert_resource(ClearColor(Color::srgb(0.1, 0.1, 0.12)));

// Camera bám theo mượt (độc lập framerate)
fn follow(
    time: Res<Time>,
    player: Single<&Transform, (With<Player>, Without<Camera2d>)>,
    mut cam: Single<&mut Transform, With<Camera2d>>,
) {
    let target = player.translation.with_z(cam.translation.z);
    cam.translation.smooth_nudge(&target, 5.0, time.delta_secs());
}
```

### Camera 3D

```rust
commands.spawn((
    Camera3d::default(),
    Transform::from_xyz(-4.0, 6.0, 10.0).looking_at(Vec3::ZERO, Vec3::Y),
    Projection::Perspective(PerspectiveProjection { fov: 60f32.to_radians(), ..default() }),
));
```

- Nhiều camera: đặt `Camera { order: 1, ..default() }` (camera order cao vẽ sau, vd. camera UI/minimap) và `viewport` cho split-screen.
- Render vào texture: từ 0.18 `RenderTarget` là component riêng trên entity camera.
- Camera controller có sẵn: 0.18 có kiểu fly và pan; **0.20** thêm `PanOrbitCamera` (xoay quanh mục tiêu kiểu editor) qua `DefaultPanOrbitCameraPlugins` trong `bevy_camera_controller` — cần thêm `MeshPickingPlugin`.
- Hiệu ứng post-process gắn làm component lên camera: `Bloom`, `Tonemapping`, 0.19 có thêm `Vignette`, `LensDistortion`.
- **0.20:** `Camera2d` mặc định dùng `Tonemapping::Linear`; `Tonemapping::None` giờ là passthrough hoàn toàn.

> **Mẹo:** tách input thành component ý định (`MoveIntent(Vec2)`, `WantsToShoot`): system đọc phím ghi vào intent, AI cũng ghi vào intent, còn một system di chuyển duy nhất dùng chung cho cả hai.
>
> **Lưu ý:** `cursor_position()` trả `None` khi chuột ngoài cửa sổ; toạ độ màn hình có Y hướng xuống, toạ độ thế giới 2D có Y hướng lên — luôn chuyển qua `viewport_to_world_2d`.

## 8. Assets, 2D, 3D

Asset được nạp bất đồng bộ: `asset_server.load()` trả về `Handle<T>` ngay lập tức, dữ liệu sẵn sàng sau vài frame. Handle là con trỏ đếm tham chiếu — khi mọi handle bị drop, asset tự giải phóng.

```mermaid
flowchart LR
  L["asset_server.load - hero.png"] --> H["Handle trả về ngay"]
  H --> BG["Tải nền: đọc file + decode"]
  BG --> RD["Dữ liệu có trong Assets - AssetEvent Added"]
  RD --> USE["Sprite / Mesh dùng được"]
  USE --> D["Mọi Handle bị drop - asset giải phóng"]
```

### Asset cơ bản

```rust
fn setup(mut commands: Commands, asset_server: Res<AssetServer>) {
    let img: Handle<Image> = asset_server.load("sprites/hero.png");
    let font: Handle<Font> = asset_server.load("fonts/Roboto.ttf");
    let sfx: Handle<AudioSource> = asset_server.load("sfx/jump.ogg");
}

// Đọc/ghi dữ liệu asset
fn edit(mut images: ResMut<Assets<Image>>, h: Res<HeroImage>) {
    if let Some(img) = images.get_mut(&h.0) { /* ... */ }
}

// Kiểm tra đã tải xong
asset_server.is_loaded_with_dependencies(&handle);

// Nghe sự kiện asset (thêm/sửa/xoá)
fn on_asset(mut r: MessageReader<AssetEvent<Image>>) {
    for ev in r.read() { if let AssetEvent::Modified { id } = ev { } }
}
```

- Hot reload: bật feature `bevy/file_watcher`, sửa file trong `assets/` là game cập nhật ngay.
- Giữ handle trong Resource để asset không bị giải phóng (vd. `#[derive(Resource)] struct GameAssets { hero: Handle<Image> }`).
- Màn hình loading đầy đủ: crate `bevy_asset_loader`.

### 2D: Sprite

```rust
commands.spawn((
    Sprite {
        image: asset_server.load("hero.png"),
        custom_size: Some(Vec2::new(64.0, 64.0)),
        flip_x: true,
        color: Color::WHITE,           // tint
        ..default()
    },
    Transform::from_xyz(0.0, 0.0, 1.0),   // z = layer
));
Sprite::from_image(handle);
Sprite::from_color(Color::srgb(1.0, 0.0, 0.0), Vec2::splat(32.0));
```

**0.20:** `Sprite` có thêm field `alpha_mode`; renderer sprite dùng chung hạ tầng với 3D (nhanh hơn), và sprite có thể gắn shader tùy biến (mục 13).

### 2D: Sprite sheet animation

```rust
#[derive(Component)]
struct Anim { first: usize, last: usize, timer: Timer }

fn setup(mut commands: Commands, server: Res<AssetServer>,
         mut layouts: ResMut<Assets<TextureAtlasLayout>>) {
    let texture = server.load("hero_run.png");
    // 6 cột × 1 hàng, mỗi frame 32×32 px
    let layout = layouts.add(TextureAtlasLayout::from_grid(UVec2::splat(32), 6, 1, None, None));
    commands.spawn((
        Sprite::from_atlas_image(texture, TextureAtlas { layout, index: 0 }),
        Anim { first: 0, last: 5, timer: Timer::from_seconds(0.1, TimerMode::Repeating) },
    ));
}

fn animate(time: Res<Time>, mut q: Query<(&mut Anim, &mut Sprite)>) {
    for (mut anim, mut sprite) in &mut q {
        anim.timer.tick(time.delta());
        if anim.timer.just_finished() {
            if let Some(atlas) = &mut sprite.texture_atlas {
                atlas.index = if atlas.index == anim.last { anim.first } else { atlas.index + 1 };
            }
        }
    }
}
```

### 2D: Mesh & shape

```rust
fn setup(mut commands: Commands, mut meshes: ResMut<Assets<Mesh>>,
         mut mats: ResMut<Assets<ColorMaterial>>) {
    commands.spawn((
        Mesh2d(meshes.add(Circle::new(30.0))),
        MeshMaterial2d(mats.add(Color::srgb(0.9, 0.3, 0.3))),
        Transform::from_xyz(100.0, 0.0, 0.0),
    ));
}
// Shape khác: Rectangle, Capsule2d, RegularPolygon, Annulus, Triangle2d
```

Tilemap lớn: `bevy_ecs_tilemap`, editor level LDtk/Tiled: `bevy_ecs_ldtk`, `bevy_ecs_tiled`.

### 3D: Mesh, Material, Light

```rust
fn setup(mut commands: Commands, mut meshes: ResMut<Assets<Mesh>>,
         mut mats: ResMut<Assets<StandardMaterial>>, server: Res<AssetServer>) {
    // Mặt đất
    commands.spawn((
        Mesh3d(meshes.add(Plane3d::default().mesh().size(20.0, 20.0))),
        MeshMaterial3d(mats.add(Color::srgb(0.3, 0.5, 0.3))),
    ));
    // Khối hộp PBR
    commands.spawn((
        Mesh3d(meshes.add(Cuboid::new(1.0, 1.0, 1.0))),
        MeshMaterial3d(mats.add(StandardMaterial {
            base_color: Color::srgb(0.8, 0.2, 0.2),
            metallic: 0.0,
            perceptual_roughness: 0.5,
            base_color_texture: Some(server.load("textures/crate.png")),
            ..default()
        })),
        Transform::from_xyz(0.0, 0.5, 0.0),
    ));
    // Ánh sáng mặt trời (0.19: shadow_maps_enabled)
    commands.spawn((
        DirectionalLight { illuminance: 10_000.0, shadow_maps_enabled: true, ..default() },
        Transform::from_xyz(4.0, 8.0, 4.0).looking_at(Vec3::ZERO, Vec3::Y),
    ));
    commands.spawn((PointLight { intensity: 1_000_000.0, range: 20.0, ..default() },
                    Transform::from_xyz(2.0, 3.0, 2.0)));
}
```

### 3D: Model glTF

```rust
// Nạp cả scene trong file .glb (mesh + material + hierarchy)
commands.spawn((
    SceneRoot(server.load(GltfAssetLabel::Scene(0).from_asset("models/knight.glb"))),
    Transform::from_xyz(0.0, 0.0, 0.0),
));
// Animation: AnimationGraph + AnimationPlayer (xem example `animated_mesh`)
let (graph, idx) = AnimationGraph::from_clip(
    server.load(GltfAssetLabel::Animation(0).from_asset("models/knight.glb")));
```

glTF là định dạng 3D chuẩn của Bevy; export từ Blender sang `.glb`. FBX không hỗ trợ trực tiếp.

> **Mẹo:** gom mọi handle vào một Resource `GameAssets` nạp ngay ở state Loading; khi spawn chỉ `.clone()` handle (rẻ, chỉ tăng bộ đếm). Dùng chung handle mesh/material cho entity giống nhau để được batching.
>
> **Lưu ý:** đường dẫn asset phân biệt hoa–thường trên Linux và Web (Windows thì không → lỗi chỉ lộ ra khi build web). Scene glTF spawn bất đồng bộ: các entity con chưa có ở frame đầu — dùng observer `On<SceneInstanceReady>` nếu cần xử lý chúng.

## 9. UI & Text

UI của Bevy cũng là entity: mỗi phần tử là một `Node` (layout kiểu CSS Flexbox/Grid, engine Taffy), lồng nhau bằng hierarchy. Không cần Canvas — có camera là UI tự vẽ lên.

### Layout

```rust
commands.spawn((
    Node {
        width: Val::Percent(100.0),
        height: Val::Percent(100.0),
        flex_direction: FlexDirection::Column,
        justify_content: JustifyContent::Center,   // trục chính
        align_items: AlignItems::Center,           // trục phụ
        row_gap: Val::Px(12.0),
        padding: UiRect::all(Val::Px(16.0)),
        ..default()
    },
    BackgroundColor(Color::srgba(0.0, 0.0, 0.0, 0.5)),
    children![
        (Text::new("PAUSED"), TextFont { font_size: FontSize::Px(48.0), ..default() }),
        menu_button("Resume", MenuAction::Resume),
        menu_button("Quit", MenuAction::Quit),
    ],
));
```

Thuộc tính hay dùng của `Node`: `position_type: PositionType::Absolute` + `left/top/right/bottom` (đặt tuyệt đối), `margin`, `border`, `display: Display::Grid` + `grid_template_columns`, `overflow: Overflow::scroll_y()`. Đơn vị `Val`: `Px`, `Percent`, `Vw`, `Vh`, `Auto`, và từ **0.20** có `Em`/`Rem` (theo cỡ chữ; helper `em(..)`, `rem(..)`). 0.20 cũng đổi field của `BorderRadius` sang `CornerRadius` (bán kính X/Y riêng, bo góc elip) và thêm marker `FixedNode` để đặt node theo viewport camera như node gốc.

### Text

```rust
#[derive(Component)]
struct ScoreText;

commands.spawn((
    ScoreText,
    Text::new("Score: 0"),
    TextFont {
        font: server.load("fonts/Roboto.ttf").into(),   // 0.19: FontSource
        font_size: FontSize::Px(32.0),                  // từ 0.19: FontSize thay f32; mặc định 0.20 = FontSize::Rem(1.0)
        ..default()
    },
    TextColor(Color::WHITE),
    Node { position_type: PositionType::Absolute, top: Val::Px(10.0), left: Val::Px(10.0), ..default() },
));

// Cập nhật HUD
fn update_score(score: Res<Score>, mut text: Single<&mut Text, With<ScoreText>>) {
    if score.is_changed() { text.0 = format!("Score: {}", score.0); }
}

// Chữ trong thế giới game (trên đầu nhân vật, damage number)
commands.spawn((Text2d::new("-10"), TextColor(Color::srgb(1.0, 0.2, 0.2)),
                Transform::from_xyz(0.0, 40.0, 5.0)));
```

Nhiều đoạn màu/size khác nhau trong một dòng: thêm con `TextSpan::new("...")`. 0.19 hỗ trợ variable font (`weight: FontWeight::BOLD`), `FontSize::Vh(..)` theo kích thước màn hình, `LetterSpacing`. Ô nhập liệu: `EditableText` (0.19); từ **0.20** cần kèm thêm component `TextInput`. 0.20 có `InlineImage` (ảnh nằm trong dòng chữ, vd. icon phím) và `InlineBox`; font chung viết `FontSource::sans_serif()` thay cho `FontSource::SansSerif`.

### Button

```rust
use bevy::picking::hover::Hovered;
use bevy::ui::Pressed;
use bevy::ui_widgets::Button;   // 0.20: thay cho bevy::ui::widgets::Button

#[derive(Component, Clone, Copy)]
enum MenuAction { Resume, Quit }

fn menu_button(label: &str, action: MenuAction) -> impl Bundle {
    (
        Button,
        Hovered::default(),
        action,
        Node { width: Val::Px(200.0), height: Val::Px(50.0),
               justify_content: JustifyContent::Center, align_items: AlignItems::Center, ..default() },
        BackgroundColor(Color::srgb(0.2, 0.2, 0.25)),
        children![Text::new(label)],
    )
}

// Cách 1 (0.20): đổi màu theo Hovered / Pressed — Interaction đã deprecated
fn button_visual(mut q: Query<(&Hovered, Has<Pressed>, &mut BackgroundColor), With<Button>>) {
    for (hovered, pressed, mut bg) in &mut q {
        bg.0 = if pressed {
            Color::srgb(0.1, 0.5, 0.1)
        } else if hovered.0 {
            Color::srgb(0.3, 0.3, 0.35)
        } else {
            Color::srgb(0.2, 0.2, 0.25)
        };
    }
}

// Cách 2: observer theo từng nút (gọn, khuyên dùng cho hành động)
commands.spawn(menu_button("Quit", MenuAction::Quit))
    .observe(|_: On<PointerPress>, mut exit: MessageWriter<AppExit>| { exit.write(AppExit::Success); });
```

Đến 0.19, cách 1 dùng `Query<(&Interaction, ..), Changed<Interaction>>` và cách 2 dùng `On<Pointer<Click>>`. Muốn nút kích hoạt khi nhả chuột thay vì khi nhấn, xem example `button` của 0.20.

### Ảnh & mẹo UI

- Ảnh trong UI: `ImageNode::new(server.load("ui/icon.png"))`; 9-slice: `ImageNode { image_mode: NodeImageMode::Sliced(..), .. }`.
- Thứ tự vẽ: `ZIndex(10)` / `GlobalZIndex(..)`.
- Health bar: Node nền + Node con có `width: Val::Percent(hp_ratio * 100.0)` cập nhật trong system.
- Widget dựng sẵn: `bevy_ui_widgets` (headless) và **Feathers** (widget kiểu editor, 0.19 có text input, dropdown, list view…). UI debug nhanh: `bevy_egui` / `bevy-inspector-egui`.

**Widget mới ở 0.20:** Feathers có thêm Color Input, List View cuộn được, Dropdown và Lazy Menu; number input kéo để đổi giá trị; theme theo ngữ cảnh với `ThemeContext`. `bevy_ui_widgets` có tab headless (`TabList`, `Tab`, `SelectedTab`).

> **Mẹo:** viết UI thành các hàm trả về `impl Bundle` (`button()`, `panel()`, `label()`) giống component của React; bật `UiDebugOptions` để vẽ viền mọi Node khi layout sai.
>
> **Lưu ý:** UI chỉ hiện khi có ít nhất một camera; `Text` là chữ UI (toạ độ màn hình), `Text2d` là chữ trong thế giới game; từ 0.19 `font_size` là `FontSize::Px(..)`, code cũ ghi `font_size: 32.0` sẽ không compile.

## 10. States, game flow & Audio

State quản lý luồng game (Menu → Playing → GameOver). System gắn vào `OnEnter/OnExit` để setup/dọn dẹp, `run_if(in_state(..))` để chỉ chạy trong state đó.

### Khai báo & chuyển state

```rust
#[derive(States, Debug, Clone, Copy, PartialEq, Eq, Hash, Default)]
enum GameState { #[default] Loading, Menu, Playing, GameOver }

app.init_state::<GameState>()
   .add_systems(OnEnter(GameState::Menu), spawn_menu)
   .add_systems(OnEnter(GameState::Playing), spawn_level)
   .add_systems(Update, (player_move, enemy_ai).run_if(in_state(GameState::Playing)))
   .add_systems(OnExit(GameState::Playing), save_highscore);

fn start_game(keys: Res<ButtonInput<KeyCode>>, mut next: ResMut<NextState<GameState>>) {
    if keys.just_pressed(KeyCode::Enter) { next.set(GameState::Playing); }
}
// Đọc state hiện tại
fn show(state: Res<State<GameState>>) { info!("{:?}", state.get()); }
```

Việc chuyển xảy ra ở schedule `StateTransition` (sau `PreUpdate`) của frame kế tiếp.

### Tự dọn entity theo state

```rust
commands.spawn((Enemy, DespawnOnExit(GameState::Playing)));   // xoá khi rời Playing
commands.spawn((MenuRoot, DespawnOnExit(GameState::Menu)));
commands.spawn((Banner, DespawnOnEnter(GameState::GameOver)));
```

### SubStates & ComputedStates

```rust
// Pause chỉ tồn tại khi đang Playing
#[derive(SubStates, Debug, Clone, Copy, PartialEq, Eq, Hash, Default)]
#[source(GameState = GameState::Playing)]
enum PlayState { #[default] Running, Paused }

app.add_sub_state::<PlayState>()
   .add_systems(Update, gameplay.run_if(in_state(PlayState::Running)));

// ComputedStates: state suy ra từ state khác (vd. InGame = Playing hoặc Paused)
#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash)]
struct InGame;
impl ComputedStates for InGame {
    type SourceStates = GameState;
    fn compute(s: GameState) -> Option<Self> {
        matches!(s, GameState::Playing).then_some(InGame)
    }
}
app.add_computed_state::<InGame>();
```

### Mẫu game flow gợi ý

1. `Loading`: nạp asset (bevy\_asset\_loader), xong thì sang `Menu`.
2. `Menu`: spawn UI với `DespawnOnExit(Menu)`, nút Start → `Playing`.
3. `Playing`: spawn level/player, gameplay chạy với `run_if(in_state(Playing))`; pause bằng SubState hoặc `Time<Virtual>::pause()`.
4. `GameOver`: hiển thị điểm, nút Retry → `Playing` (entity cũ đã tự dọn).

```mermaid
stateDiagram-v2
  [*] --> Loading
  Loading --> Menu: asset tải xong
  Menu --> Playing: bấm Start
  state Playing {
    [*] --> Running
    Running --> Paused: Esc
    Paused --> Running: Esc
  }
  Playing --> GameOver: HP về 0
  GameOver --> Playing: Retry
  GameOver --> Menu: Quit
```

Running/Paused là SubState của Playing: rời Playing thì SubState tự biến mất, vào lại luôn bắt đầu từ Running.

### Audio

```rust
// Phát 1 lần rồi tự xoá entity
commands.spawn((AudioPlayer::new(server.load("sfx/hit.ogg")), PlaybackSettings::DESPAWN));

// Nhạc nền lặp
commands.spawn((
    AudioPlayer::new(server.load("music/theme.ogg")),
    PlaybackSettings::LOOP.with_volume(bevy::audio::Volume::Linear(0.5)),
    MusicTrack,
));

// Điều khiển khi đang phát
fn control(sink: Single<&mut AudioSink, With<MusicTrack>>, keys: Res<ButtonInput<KeyCode>>) {
    let mut sink = sink.into_inner();
    if keys.just_pressed(KeyCode::KeyM) { sink.toggle_playback(); }
}
// Âm lượng tổng: Resource GlobalVolume
```

- Định dạng mặc định: `.ogg` (vorbis), `.wav`; mp3/flac cần bật feature.
- Âm thanh không gian: `PlaybackSettings { spatial: true, .. }` + `SpatialListener` trên camera/player.
- Cần mixer, fade, bus → `bevy_kira_audio` hoặc `bevy_seedling`.

> **Mẹo:** gắn `DespawnOnExit(..)` cho mọi entity thuộc một màn (level, đạn, UI menu) — Retry sẽ sạch sẽ mà không cần viết hàm dọn dẹp. Âm thanh ngắn dùng `PlaybackSettings::DESPAWN` để không tích tụ entity rác.
>
> **Lưu ý:** `NextState::set` chỉ có hiệu lực ở lần chạy `StateTransition` kế tiếp, không phải ngay lập tức; trình duyệt chặn âm thanh cho đến khi người chơi click/nhấn phím lần đầu.

## 11. Scene & BSN (mới ở 0.19)

Bevy 0.19 đưa vào hệ scene thế hệ mới dựa trên **BSN (Bevy Scene Notation)**: mô tả cây entity bằng macro `bsn!`, ghép được như prefab. **0.20** làm gọn cú pháp, nên code BSN viết cho 0.19 phải sửa. Đến 0.20 vẫn chỉ viết trong code; nạp file `.bsn` từ asset vẫn nằm trong kế hoạch bản sau.

### BSN cơ bản

```rust
// Cú pháp 0.20
fn sword() -> impl Scene {
    bsn! { Sword Damage(10) }
}

fn player() -> impl Scene {
    bsn! {
        Player { score: 10 }
        Children [
            @sword()   // tham chiếu scene khác: bắt buộc tiền tố @
            --         // 0.20: tách các entity trong danh sách bằng --
            Shield
        ]
    }
}

fn setup(mut commands: Commands) {
    commands.spawn_scene(player());
}
```

- Scene là các **patch có thể ghép**: một scene có thể kế thừa/ghi đè scene khác (giống Prefab Variant của Unity).
- Hỗ trợ relationships, observer (`on(..)`) và đặt tên entity (`#OkButton`) ngay trong scene.
- Đổi cú pháp ở **0.20**: tham chiếu scene cần `@` (`@bien`, `@ham()`, `@SceneComponent`, `@{bieu_thuc}`); bỏ phần lớn wrapper `template_value(..)`; enum không cần `VariantDefaults` nhưng phải ghi đủ mọi field; entity trong danh sách tách bằng `--` (dấu phẩy và `()` bị deprecated); danh sách gốc nên dùng `bsn_list! { .. }`.
- 0.20 thêm event `Ready` (mục 5) để biết khi nào cả cây scene đã spawn xong.
- Widget Feathers viết bằng BSN — đọc source của chúng là cách học cú pháp nhanh nhất.
- Cú pháp còn đang phát triển: tra example `scene` trong repo Bevy đúng tag `v0.20.x` trước khi dùng sâu.

### Khi nào dùng gì

| Nhu cầu | Cách làm |
| --- | --- |
| Prefab nhỏ trong code | Hàm trả về `impl Bundle` (tuple + `children![]`) hoặc `bsn!` |
| Prefab phức tạp, nhiều biến thể | `bsn!` + ghép scene |
| Model 3D từ Blender | glTF + `SceneRoot` (mục 8) |
| Level 2D thiết kế bằng tool | LDtk/Tiled + crate tương ứng |
| Save/Load trạng thái game | Serialize component qua `Reflect` + serde, hoặc `DynamicScene` |

### Save game với Reflect (cách truyền thống)

```rust
#[derive(Component, Reflect, Default)]
#[reflect(Component)]
struct Health(f32);

app.register_type::<Health>();   // thường tự đăng ký nhờ feature reflect_auto_register

fn save(world: &mut World) {
    // Lấy danh sách entity trước (query cần &mut World)
    let entities: Vec<Entity> = world
        .query_filtered::<Entity, With<Health>>()
        .iter(world)
        .collect();
    let scene = DynamicSceneBuilder::from_world(world)
        .deny_all_resources()
        .extract_entities(entities.into_iter())
        .build();
    let registry = world.resource::<AppTypeRegistry>().read();
    let ron = scene.serialize(&registry).unwrap();
    // ghi `ron` ra file (native: std::fs; web: localStorage)
}
```

Với save game đơn giản (điểm, level, setting), thường gọn hơn khi dùng struct riêng + `serde` + `ron`/`serde_json`. Setting người chơi: 0.19 có `SettingsPlugin` tự lưu/nạp resource cấu hình.

> **Mẹo:** cho đến khi BSN ổn định và có file `.bsn`, hàm trả về `impl Bundle` là cách làm prefab an toàn nhất; chuyển sang `bsn!` dần cho các prefab có nhiều biến thể.
>
> **Lưu ý:** save game bằng `DynamicScene` lưu cả Entity ID nội bộ — khi nạp lại phải map sang entity mới; với game nhỏ, lưu struct dữ liệu riêng (level, vị trí, inventory) dễ bảo trì hơn.

## 12. ECS nâng cao

Các công cụ dưới đây giải quyết những tình huống system thường không làm được: xung đột borrow, trạng thái riêng của system, truy cập `World` trực tiếp, phản ứng khi component được thêm/xoá.

### Change detection

```rust
Query<&Health, Changed<Health>>          // đổi kể từ lần system này chạy trước
Query<Entity, Added<Enemy>>
Query<Ref<Health>>                       // kiểm tra thủ công: h.is_changed(), h.is_added()
fn gone(mut removed: RemovedComponents<Enemy>) { for e in removed.read() { } }

// Tránh đánh dấu "changed" khi giá trị không đổi
hp.set_if_neq(Health(100.0));
// Ghi mà không kích hoạt change detection
hp.bypass_change_detection().0 = 5.0;
```

`DerefMut` trên `Mut<T>` là đã tính “changed”, kể cả khi gán cùng giá trị.

### Local, ParamSet, SystemParam tự định nghĩa

```rust
// Local: biến riêng của system, giữ giữa các lần chạy
fn counter(mut frames: Local<u32>) { *frames += 1; }

// ParamSet: nhiều query xung đột, dùng lần lượt
fn swap(mut set: ParamSet<(Query<&mut Transform, With<Player>>,
                           Query<&mut Transform, With<Enemy>>)>) {
    for mut t in set.p0().iter_mut() { t.translation.x += 1.0; }
    for mut t in set.p1().iter_mut() { t.translation.x -= 1.0; }
}

// Gộp nhiều param thành một
#[derive(SystemParam)]
struct Combat<'w, 's> {
    commands: Commands<'w, 's>,
    targets: Query<'w, 's, (Entity, &'static mut Health), With<Enemy>>,
    score: ResMut<'w, Score>,
}
fn hit(mut c: Combat) { /* c.targets, c.score ... */ }
```

### Exclusive system & World

```rust
// Chạy một mình, truy cập toàn bộ World, thay đổi có hiệu lực ngay
fn reset(world: &mut World) {
    world.resource_mut::<Score>().0 = 0;
    let e = world.spawn(Player).id();
    world.entity_mut(e).insert(Health(100.0));
    let mut q = world.query_filtered::<Entity, With<Enemy>>();
    let enemies: Vec<Entity> = q.iter(world).collect();
    for e in enemies { world.despawn(e); }
}
```

**0.20:** exclusive system được gộp vào system thường — `&mut World` có thể đứng ở bất kỳ vị trí nào trong danh sách tham số (và đi cùng param khác như `Local`); `ExclusiveMarker` bị bỏ.

### Custom command

```rust
// Command = closure hoặc struct impl Command, chạy với &mut World
commands.queue(|world: &mut World| { world.resource_mut::<Score>().0 += 10; });

// EntityCommand qua extension trait
trait SpawnExt { fn spawn_bullet(&mut self, pos: Vec3); }
impl SpawnExt for Commands<'_, '_> {
    fn spawn_bullet(&mut self, pos: Vec3) {
        self.spawn((Bullet, Transform::from_translation(pos)));
    }
}
```

### One-shot system (gọi system theo yêu cầu)

```rust
#[derive(Resource)]
struct Systems { reset_level: SystemId }

fn init(world: &mut World) {
    let id = world.register_system(reset_level);
    world.insert_resource(Systems { reset_level: id });
}
fn on_button(mut commands: Commands, s: Res<Systems>) {
    commands.run_system(s.reset_level);
}
```

### Component hooks & immutable component

```rust
#[derive(Component)]
#[component(on_add = on_add_enemy, on_remove = on_remove_enemy)]
struct Enemy;

fn on_add_enemy(mut world: DeferredWorld, ctx: HookContext) {
    world.resource_mut::<EnemyCount>().0 += 1;   // ctx.entity
}
fn on_remove_enemy(mut world: DeferredWorld, _ctx: HookContext) {
    world.resource_mut::<EnemyCount>().0 -= 1;
}

// Immutable: chỉ thay bằng insert, đảm bảo hook luôn chạy
#[derive(Component)]
#[component(immutable)]
struct Team(u8);
```

Hook gắn cứng vào type (1 hook mỗi loại); observer linh hoạt hơn (nhiều observer, gắn theo entity). Dùng hook cho bất biến nội bộ, observer cho gameplay.

### Reflect

`#[derive(Reflect)]` cho phép đọc/ghi field theo tên lúc runtime: cần cho inspector (`bevy-inspector-egui`), save/load scene, BSN, Remote Protocol (BRP — điều khiển game đang chạy qua JSON-RPC).

```rust
#[derive(Component, Reflect, Default)]
#[reflect(Component, Default)]
struct Speed(f32);
```

### Storage & hiệu năng ECS

- Mặc định component lưu dạng **Table** (duyệt nhanh). Component thêm/xoá liên tục (marker `Stunned`, `Hovered`): `#[component(storage = "SparseSet")]` để tránh di chuyển archetype.
- 0.19: `query.contiguous_iter_mut()` trả slice liền mạch → auto-vectorize/SIMD (chỉ với Table, không có filter `Changed/Added`).
- Nhiều system nhỏ song song tốt hơn một system khổng lồ; tránh `ResMut` dùng chung không cần thiết vì nó khóa song song.
- `par_iter_mut()` khi mỗi entity có việc nặng (>1000 entity).

**0.20:** `#[component(summary_tick)]` cho phép query `Changed<T>` bỏ qua cả cột entity không đổi (có lợi khi có rất nhiều entity nhưng ít cái thay đổi mỗi frame); `iter_many` giờ trả về `Result` cho từng phần tử (dùng `.matched()` để chỉ lấy cái khớp).

> **Mẹo:** khi system có hơn \~6 tham số hoặc nhiều system cùng dùng một nhóm param, gom vào `#[derive(SystemParam)]` — code gọn và dễ test hơn.
>
> **Lưu ý:** exclusive system (`&mut World`) chặn mọi system khác chạy song song — dùng cho việc hiếm (reset level, load save), không dùng mỗi frame. Hook chạy mỗi lần thêm/xoá component, kể cả trong `spawn_batch` hàng nghìn entity — giữ hook thật nhẹ.

## 13. Shader & Material tùy biến

Từ **0.20**, shader của Bevy viết bằng **WESL** — phần mở rộng chuẩn của WGSL (có module, `import`, biên dịch điều kiện), thay cho dialect riêng `#import`/`#ifdef` của các bản trước; chạy qua wgpu trên Vulkan/Metal/DX12/WebGPU. Material tùy biến = struct Rust derive `AsBindGroup` + file `.wesl` trong `assets/shaders/` (đến 0.19 là `.wgsl`).

| Unity | Bevy |
| --- | --- |
| HLSL / ShaderLab | WESL với `import ...;` (0.20); đến 0.19 là WGSL + `#import` |
| Properties block | Field của struct với `#[uniform]`, `#[texture]`, `#[sampler]` |
| `material.SetFloat(..)` | `materials.get_mut(&handle)` rồi sửa field |
| URP Lit | `StandardMaterial` (PBR) |
| Kế thừa Lit shader | `ExtendedMaterial<StandardMaterial, MyExt>` |
| Shader cho Sprite / 2D | `SpriteMeshMaterial`, `ExtendedMaterial2d` (0.20) |
| `#pragma multi_compile` / keyword | `@if(DEF)` (0.20), shader def từ `specialize` |
| Shader Graph | Không có chính thức — viết shader tay |
| `_Time` | `globals.time` |

```mermaid
flowchart LR
  RS["Rust: struct DissolveMaterial - derive AsBindGroup"] --> BG["Bind group trên GPU - binding 0 uniform, 1 texture, 2 sampler"]
  BG --> WG["dissolve.wesl - group constants::MATERIAL_BIND_GROUP"]
  EN["Entity: Mesh3d + MeshMaterial3d"] --> RP["Render pass"]
  WG --> RP
  RP --> PX["Pixel trên màn hình"]
```

Số trong `#[uniform(0)]`, `#[texture(1)]`, `#[sampler(2)]` phải khớp đúng với `@binding(..)` trong shader.

### Material 3D: hiệu ứng dissolve

```rust
use bevy::{prelude::*, render::render_resource::{AsBindGroup, ShaderType}, shader::ShaderRef};

#[derive(ShaderType, Clone, Copy)]
struct DissolveParams { color: Vec4, progress: f32 }

#[derive(Asset, TypePath, AsBindGroup, Clone)]
struct DissolveMaterial {
    #[uniform(0)]
    params: DissolveParams,
    #[texture(1)]
    #[sampler(2)]
    noise: Handle<Image>,
}

impl Material for DissolveMaterial {
    fn fragment_shader() -> ShaderRef { "shaders/dissolve.wesl".into() }
    fn alpha_mode(&self) -> AlphaMode { AlphaMode::Mask(0.5) }
}

// Đăng ký & dùng
app.add_plugins(MaterialPlugin::<DissolveMaterial>::default());

commands.spawn((
    Mesh3d(meshes.add(Sphere::new(1.0))),
    MeshMaterial3d(dissolve_mats.add(DissolveMaterial {
        params: DissolveParams { color: Vec4::new(1.0, 0.5, 0.1, 1.0), progress: 0.0 },
        noise: server.load("textures/noise.png"),
    })),
));

// Animate từ CPU
fn animate(time: Res<Time>, mut mats: ResMut<Assets<DissolveMaterial>>) {
    for (_, m) in mats.iter_mut() {
        m.params.progress = (time.elapsed_secs().sin() * 0.5 + 0.5);
    }
}
```

`assets/shaders/dissolve.wesl`:

```wgsl
// WESL - Bevy 0.20
// (0.19: #import bevy_pbr::forward_io::VertexOutput và @group(#{MATERIAL_BIND_GROUP}))
import bevy_pbr::render::forward_io::VertexOutput;

struct DissolveParams { color: vec4<f32>, progress: f32 };

@group(constants::MATERIAL_BIND_GROUP) @binding(0) var<uniform> params: DissolveParams;
@group(constants::MATERIAL_BIND_GROUP) @binding(1) var noise_tex: texture_2d<f32>;
@group(constants::MATERIAL_BIND_GROUP) @binding(2) var noise_samp: sampler;

@fragment
fn fragment(in: VertexOutput) -> @location(0) vec4<f32> {
    let n = textureSample(noise_tex, noise_samp, in.uv).r;
    if (n < params.progress) { discard; }
    let edge = smoothstep(params.progress, params.progress + 0.05, n);
    return mix(vec4(1.0, 0.8, 0.2, 1.0), params.color, edge);   // viền cháy
}
```

### Ghi nhớ khi viết shader (WESL) cho Bevy

- Bind group: `@group(constants::MATERIAL_BIND_GROUP)` (0.20); đến 0.19 là `@group(#{MATERIAL_BIND_GROUP})`. Không hard-code số group.
- Thời gian trên GPU: `import bevy_pbr::render::mesh_view_bindings::globals;` rồi dùng `globals.time` (0.19: `#import bevy_pbr::mesh_view_bindings::globals`).
- Module của bạn: `import super::my_utils::hsv_to_rgb;`; biên dịch điều kiện `@if(VERTEX_COLORS)` thay cho `#ifdef`. Đường dẫn module của Bevy đổi nhiều ở 0.20 (vd. `bevy_pbr::prepass_utils` → `bevy_pbr::prepass::utils`).
- Vertex shader tùy biến: implement `vertex_shader()`; cần thêm attribute thì override `specialize`.
- Gom uniform vào một struct `ShaderType` để tránh lỗi alignment (đặc biệt khi build WebGL2).
- Shader hot-reload cùng `file_watcher`; extension wgsl-analyzer hỗ trợ WESL. 0.20 bỏ hẳn GLSL.

### 2D, mở rộng PBR, post-process

- **2D:** trait `Material2d` + `Material2dPlugin` + `MeshMaterial2d`, cùng cách làm. **0.20** thêm `ExtendedMaterial2d` + `MaterialExtension2d` (mở rộng material 2D có sẵn) và shader gắn thẳng lên sprite qua `SpriteMeshMaterial` + `SpriteMeshMaterialPlugin` — dùng cho flash khi trúng đòn, outline, dissolve trên sprite.
- **Mở rộng PBR:** `ExtendedMaterial { base: StandardMaterial { .. }, extension: MyExt { .. } }` — giữ ánh sáng/bóng của Bevy, chỉ chèn thêm logic (vd. toon shading, outline).
- **Post-process:** từ 0.19 `RenderGraph` được thay bằng schedule — render pass là system bình thường, xếp thứ tự bằng `.after(Core3dSystems::MainPass)`. Tham khảo example `custom_post_processing` đúng bản.
- **Compute shader:** example `compute_shader_game_of_life`; particle GPU dùng crate `bevy_hanabi`.
- **0.20:** mesh shader (task + mesh stage thay vertex stage) cho desktop; không chạy trên web.

Ví dụ chính thức nên đọc theo thứ tự: `shader_material` → `shader_material_2d` → `extended_material` → `animate_shader` → `custom_vertex_attribute` → `custom_post_processing`.

> **Mẹo:** bắt đầu bằng `ExtendedMaterial` thay vì viết Material từ đầu — giữ được ánh sáng/bóng PBR và chỉ cần viết phần hiệu ứng. Bật `file_watcher` và để game chạy trong khi sửa `.wesl`.
>
> **Lưu ý:** lỗi shader chỉ báo lúc runtime (trong log), không báo lúc `cargo build`; WebGL2 không có storage buffer và compute shader — kiểm tra sớm nếu định build web.

## 14. Debug, hiệu năng, test, build & WASM

Debug trong Bevy chủ yếu bằng log, gizmo và inspector (không có editor); đo hiệu năng bằng diagnostics và Tracy.

### Log & gizmo

```rust
info!("spawned {:?}", entity);   warn!("low hp");   error!("...");   debug!("...");
// Lọc log: RUST_LOG=info,my_game=debug cargo run

fn draw_debug(mut gizmos: Gizmos, q: Query<&Transform, With<Enemy>>) {
    for tf in &q {
        gizmos.circle_2d(tf.translation.truncate(), 20.0, Color::srgb(1.0, 0.0, 0.0));
    }
    gizmos.line_2d(Vec2::ZERO, Vec2::new(100.0, 0.0), Color::WHITE);
    gizmos.arrow(Vec3::ZERO, Vec3::Y * 2.0, Color::srgb(0.0, 1.0, 0.0));
}
```

0.19 có thêm `gizmos.text_2d(..)` (chữ debug) và `TransformGizmoPlugin` (tay cầm di chuyển/xoay/scale kiểu editor).

**0.20:** `RenderDebugOverlay` có sẵn trong `DefaultPlugins` (tắt mặc định, bật bằng phím F1/F2) để soi các lớp render.

### FPS & diagnostics

```rust
use bevy::diagnostic::{FrameTimeDiagnosticsPlugin, LogDiagnosticsPlugin};
app.add_plugins((FrameTimeDiagnosticsPlugin::default(), LogDiagnosticsPlugin::default()));
// 0.19: overlay FPS ngay trong game qua DiagnosticsOverlayPlugin (preset DiagnosticsOverlay::fps())
```

- **Inspector:** `bevy-inspector-egui` → `WorldInspectorPlugin` xem/sửa mọi entity lúc chạy (gần giống Inspector Unity).
- **Profiler:** bật feature `bevy/trace_tracy`, mở Tracy để xem thời gian từng system từng frame.
- **Lỗi ambiguity:** `app.edit_schedule(Update, |s| { s.set_build_settings(ScheduleBuildSettings { ambiguity_detection: LogLevel::Warn, ..default() }); });` — báo các system ghi cùng dữ liệu mà chưa xếp thứ tự.

### Checklist hiệu năng

- [ ] Chạy bản release khi đo (`cargo run --release`) — debug có thể chậm 10–100×.
- [ ] Dùng chung `Handle<Mesh>`/`Handle<Material>` cho entity giống nhau → tự động batching/instancing.
- [ ] Despawn đạn/hiệu ứng ra khỏi màn hình; cân nhắc pooling khi spawn/despawn hàng nghìn/frame.
- [ ] Component đổi liên tục → SparseSet; tránh insert/remove mỗi frame trên nhiều entity.
- [ ] Va chạm nhiều vật thể → crate physics (có broadphase) thay vì `iter_combinations` O(n²).
- [ ] Tắt feature không dùng để giảm kích thước binary và thời gian compile.

### Test logic game

```rust
#[test]
fn damage_reduces_health() {
    let mut app = App::new();
    app.add_plugins(MinimalPlugins)             // không window, không render
       .add_message::<DamageMsg>()
       .add_systems(Update, apply_damage);

    let e = app.world_mut().spawn(Health(100.0)).id();
    app.world_mut().write_message(DamageMsg { target: e, amount: 30.0 });
    app.update();                                // chạy 1 frame

    assert_eq!(app.world().get::<Health>(e).unwrap().0, 70.0);
}

// Chạy 1 system lẻ trên World
use bevy::ecs::system::RunSystemOnce;
world.run_system_once(my_system).unwrap();
```

Cần thời gian giả: `app.insert_resource(TimeUpdateStrategy::ManualDuration(Duration::from_millis(16)))`.

### Build phát hành (desktop)

1. `cargo build --release` → file chạy trong `target/release/`.
2. Copy thư mục `assets/` cạnh file chạy.
3. Windows: ẩn console bằng `#![windows_subsystem = "windows"]` đầu `main.rs` (chỉ cho release: `#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]`).
4. Đóng gói/CI đa nền tảng: template `bevy_new_2d` (TheBevyFlock) có sẵn GitHub Actions build Windows/macOS/Linux/Web và upload itch.io.

### Build Web (WASM)

1. `rustup target add wasm32-unknown-unknown`.
2. Cách nhanh nhất: `cargo install wasm-server-runner`, thêm vào `.cargo/config.toml`: `[target.wasm32-unknown-unknown] runner = "wasm-server-runner"`, rồi `cargo run --target wasm32-unknown-unknown`.
3. Build để deploy: Bevy CLI (`bevy build web`) hoặc `trunk` / `wasm-bindgen` + `wasm-opt -Oz`, dùng profile `wasm-release` ở mục 1.
4. Web không có thread → không song song; âm thanh chỉ phát sau khi người dùng tương tác; WebGPU cần feature `webgpu`, mặc định là WebGL2.

> **Mẹo:** test cảm giác game (tốc độ, độ trễ input) luôn trên bản `--release`; viết test cho logic thuần (damage, inventory, AI quyết định) bằng `MinimalPlugins`, không cần mở cửa sổ.
>
> **Lưu ý:** `MinimalPlugins` không có AssetPlugin, input, window — system dùng `Res<AssetServer>` hoặc `ButtonInput` sẽ lỗi thiếu resource trong test; thêm đúng plugin cần thiết hoặc `init_resource` thủ công.

## 15. Hệ sinh thái crate

Bevy cố ý giữ lõi nhỏ; physics, input mapping, tilemap, networking… đến từ crate cộng đồng. Luôn kiểm tra bảng tương thích phiên bản trong README của crate trước khi nâng Bevy.

| Nhu cầu | Crate | Ghi chú |
| --- | --- | --- |
| Physics 2D/3D | `avian2d` / `avian3d` | ECS-native, API thân thiện Bevy nhất |
| Physics (thay thế) | `bevy_rapier2d` / `bevy_rapier3d` | Dựa trên Rapier, lâu đời |
| Input mapping, rebinding | `leafwing-input-manager`, `bevy_enhanced_input` | Action thay vì phím cứng |
| Loading asset theo state | `bevy_asset_loader` | Khai báo asset collection bằng derive |
| Debug UI / Inspector | `bevy_egui`, `bevy-inspector-egui` | Tool nội bộ, editor tự làm |
| Tilemap | `bevy_ecs_tilemap`, `bevy_ecs_ldtk`, `bevy_ecs_tiled` | Map lớn hiệu năng cao, import từ LDtk/Tiled |
| Tween / easing | `bevy_tweening` | Hoặc `EaseFunction` + `Curve` có sẵn trong Bevy |
| Particle | `bevy_hanabi` (GPU), `bevy_enoki` (2D) | VFX |
| Audio nâng cao | `bevy_kira_audio`, `bevy_seedling` | Mixer, fade, bus |
| Networking | `lightyear`, `bevy_replicon` | Client–server, prediction, rollback |
| AI | `big-brain` (utility AI), `bevy_behave` (behavior tree), `pathfinding` |  |
| Camera | `bevy_panorbit_camera`, `bevy_pancam` | 0.20 đã có sẵn PanOrbitCamera; dùng crate khi cần thêm tùy chọn |
| Save/Load | `bevy_save`, `moonshine-save` | Snapshot world |
| Dialogue | `bevy_yarnspinner` | Yarn Spinner như bên Unity |
| Random | `rand`, `bevy_rand` | `bevy_rand` cho RNG có seed theo entity |
| Template dự án | `bevy_new_2d` (TheBevyFlock) | Cấu trúc chuẩn + CI + itch.io |
| Editor kiểu Unity | `Blenvy` (dùng Blender làm editor), `Skein` | Thiết kế level trong Blender |

Tìm thêm: [Bevy Assets](https://bevy.org/assets/) và tag `bevy` trên crates.io. Crate chưa lên 0.19 thì giữ dự án ở 0.18 hoặc dùng nhánh git của crate.

Trước khi nâng dự án lên 0.20, kiểm tra từng crate trong Cargo.toml đã có bản hỗ trợ 0.20 chưa; chỉ một crate còn kẹt ở 0.19 là cả dự án phải đợi.

> **Lưu ý:** mỗi crate hỗ trợ đúng một dòng Bevy (vd. crate 0.x.y ↔ Bevy 0.19). Hai crate phụ thuộc hai bản Bevy khác nhau sẽ gây lỗi compile khó hiểu kiểu "expected `bevy_ecs::Component`, found `bevy_ecs::Component`" — kiểm tra bằng `cargo tree -d -i bevy_ecs`.

## 16. Tra nhanh Unity → Bevy, lộ trình học, tài nguyên

### Bảng tra Unity → Bevy

| Unity | Bevy |
| --- | --- |
| `GameObject` | `Entity` (`commands.spawn(..)`) |
| `MonoBehaviour` field | `#[derive(Component)] struct` |
| `Update()` / `FixedUpdate()` | system trong `Update` / `FixedUpdate` |
| `Start()` / `Awake()` | system trong `Startup`, `OnEnter(state)`, hoặc observer `On<Add, T>` |
| `OnDestroy()` | observer `On<Remove, T>` / component hook `on_remove` |
| `Instantiate(prefab)` | hàm trả `impl Bundle`, `bsn!` scene, `SceneRoot` |
| `Destroy(go)` | `commands.entity(e).despawn()` |
| `GetComponent<T>()` | `query.get(entity)` |
| `FindObjectsOfType<T>()` | `Query<&T>` |
| `CompareTag("Enemy")` | marker component + `With<Enemy>` |
| Singleton / GameManager | `Resource` |
| `ScriptableObject` (data) | `Resource` hoặc custom `Asset` |
| `SceneManager.LoadScene` | `NextState<GameState>` + `DespawnOnExit` |
| `UnityEvent` / C# event | `Event` + observer, hoặc `Message` |
| `Coroutine` / `Invoke` | `Timer`, `commands.delayed()`, `run_if(on_timer)` |
| `Time.deltaTime` | `time.delta_secs()` |
| `Input.GetKeyDown` | `keys.just_pressed(KeyCode::..)` |
| `transform.parent` | `ChildOf` / `Children` |
| `Animator` | `AnimationPlayer` + `AnimationGraph` (3D), atlas index (2D) |
| Canvas + `RectTransform` | `Node` (Flexbox/Grid) |
| `Resources.Load` / Addressables | `asset_server.load("..")` |
| `Rigidbody` / `Collider` | `avian`: `RigidBody`, `Collider` component |
| `Debug.DrawLine` / Gizmos | `Gizmos` system param |
| Inspector | `bevy-inspector-egui` |
| Package | `Plugin` + crate |

### Lộ trình học đề xuất

1. **Rust đủ dùng** (song song): ownership/borrow, trait, enum + match, closure, `Option/Result`, generic cơ bản. Bevy ít khi cần lifetime phức tạp.
2. **Mục 1–4:** làm Pong hoặc Breakout — spawn, query, input, va chạm AABB tự viết, điểm số bằng Resource.
3. **Mục 5–10:** làm một game 2D hoàn chỉnh nhỏ (top-down shooter / platformer): sprite animation, state Menu→Play→GameOver, UI HUD, âm thanh, observer cho damage.
4. **Thêm crate:** avian2d cho physics, leafwing/enhanced input, bevy\_asset\_loader; cấu trúc code theo plugin (mỗi thư mục = một plugin).
5. **Nâng cao:** mục 12–13 — SystemParam, hook, Reflect + inspector, material WESL tùy biến (dissolve, outline, toon).
6. **Phát hành:** build WASM lên itch.io, tham gia **Bevy Jam** để có deadline thật.
7. **Đọc sâu khi cần:** source của Bevy và examples đúng tag phiên bản — là tài liệu chính xác nhất.

### Cạm bẫy hay gặp

- Copy code cũ từ mạng (Bundle, `EventReader`, `Trigger`) → kiểm tra phiên bản bài viết trước.
- Panic B0001 (query xung đột) → thêm `Without<..>` hoặc `ParamSet`.
- Spawn bằng Commands rồi query ngay trong cùng system không thấy → commands áp dụng sau system.
- Thứ tự system ngẫu nhiên gây bug 1 frame → dùng `.chain()` / `.after()`.
- Sprite không hiện → quên spawn camera, sai Z, hoặc đường dẫn asset sai (xem log warning).
- Pixel art bị mờ → `ImagePlugin::default_nearest()`.
- Compile chậm → `dynamic_linking` + linker nhanh + `opt-level` như mục 1.

### Tài nguyên

- [Bevy 0.20 release notes](https://bevy.org/news/bevy-0-20/) — bản mới nhất (08/10/2026), kèm code mẫu.
- [Migration guide 0.19 → 0.20](https://bevy.org/learn/migration-guides/0-19-to-0-20/), [0.18 → 0.19](https://bevy.org/learn/migration-guides/0-18-to-0-19/), [0.17 → 0.18](https://bevy.org/learn/migration-guides/0-17-to-0-18/).
- [Bevy 0.19 release notes](https://bevy.org/news/bevy-0-19/) và [0.18 release notes](https://bevy.org/news/bevy-0-18/).
- [Bevy Examples](https://bevy.org/examples/) — chạy trực tiếp trên web, có source (vd. [shader\_material](https://bevy.org/examples/shaders/shader-material/) đã dùng WESL).
- [docs.rs/bevy](https://docs.rs/bevy/latest/bevy/) — API reference.
- [Bevy Cheat Book](https://bevy-cheatbook.github.io/) — giải thích khái niệm rất tốt, nhưng một số trang viết cho bản cũ.
- [Tainted Coders](https://taintedcoders.com/) — hướng dẫn Bevy đã cập nhật lên 0.20.
- [Bevy Assets](https://bevy.org/assets/) — danh sách crate, game, tutorial cộng đồng.
- Discord chính thức của Bevy — kênh #help phản hồi nhanh.

## 17. Dùng cheatsheet này với Claude Code / AI agent

Bài này viết để AI agent đọc được: sơ đồ là Mermaid (văn bản), code là code block có gắn ngôn ngữ. Lưu thành file Markdown và đặt vào repo là Claude Code dùng được ngay.

### Cách đưa vào dự án

1. Lưu nội dung bài này thành file Markdown, ví dụ `bevy-cheatsheet.md`.
2. Đặt file vào repo game: `docs/bevy-cheatsheet.md`.
3. Thêm vào `CLAUDE.md` ở gốc repo đoạn mẫu bên dưới.
4. Khi nâng Bevy lên bản mới: cập nhật file cheatsheet trước, rồi mới nhờ agent migrate code.

### Đoạn mẫu cho CLAUDE.md

```markdown
## Bevy
- Engine: Bevy 0.20 (Rust edition 2024). Không dùng API của bản cũ hơn.
- Shader viết bằng WESL (.wesl, import ...;), không dùng .wgsl với #import.
- Trước khi viết hoặc sửa code Bevy, đọc docs/bevy-cheatsheet.md (phần liên quan + mục 17).
- Nếu cheatsheet mâu thuẫn với docs.rs hoặc examples của tag v0.20.x, tin docs.rs/examples và báo lại để sửa cheatsheet.
- Mỗi tính năng là một Plugin trong thư mục riêng; main.rs chỉ add_plugins.
- Sau mỗi thay đổi: chạy cargo check và cargo clippy; chạy cargo test nếu có test.
```

### Quy tắc cho agent khi viết code Bevy 0.19

| Không dùng (API cũ) | Dùng thay thế (0.20) |
| --- | --- |
| `SpriteBundle`, `Camera2dBundle`, `PbrBundle`… | Spawn component trực tiếp: `Sprite`, `Camera2d`, `Mesh3d` + `MeshMaterial3d` |
| `EventReader` / `EventWriter` / `add_event` | `MessageReader` / `MessageWriter` / `add_message` |
| `Trigger<T>`, `OnAdd`, `On<Add, C>` | `On<T>`, `On<Add<C>>`, `On<Remove<C>>` |
| `Pointer<Press>` (và các `Pointer<X>`) | `PointerPress`…, generic: `E: PointerEvent` |
| `Interaction` (polling nút) | Component `Hovered` + `Pressed` |
| `bevy::ui::widgets::Button` | `bevy::ui_widgets::Button` |
| `StateScoped(..)` | `DespawnOnExit(..)` / `DespawnOnEnter(..)` |
| `Parent`, `set_parent`, `despawn_recursive` | `ChildOf`, `insert(ChildOf(p))`, `despawn()` |
| `query.single()` trả thẳng giá trị | `query.single()?` (Result) hoặc `Single<..>` |
| `font_size: 32.0`, `font: handle`, `FontSource::SansSerif` | `FontSize::Px(32.0)`, `handle.into()`, `FontSource::sans_serif()` |
| `shadows_enabled` | `shadow_maps_enabled` |
| `time.delta_seconds()` | `time.delta_secs()` |
| Cùng type derive cả `Component` và `Resource` | Tách thành hai type |
| Shader `.wgsl` + `#import a::b` + `#ifdef` | `.wesl` + `import a::b;` + `@if(..)` |
| `@group(#{MATERIAL_BIND_GROUP})` | `@group(constants::MATERIAL_BIND_GROUP)` |
| BSN 0.19: dấu phẩy trong danh sách, scene không có `@` | `--` giữa các entity, `@scene()` |
| `BorderRadius { top_left: Val, .. }` | Field kiểu `CornerRadius` |
| `NextState::set_if_neq` | `set_if_different` |

Nguyên tắc chung:

- Ưu tiên `#[require(..)]` thay cho Bundle tự viết; ưu tiên `Single`/`Populated` thay cho `unwrap()`.
- System có thứ tự phụ thuộc phải ghi `.after()`/`.chain()`/`SystemSet` rõ ràng; chỉ cần thứ tự khi xung đột dữ liệu thì dùng `after_weak`/`chain_weak`.
- Input đọc ở `Update`, physics ở `FixedUpdate`.
- Entity theo màn chơi luôn có `DespawnOnExit(state)`.
- Cần biết cả cây entity đã spawn xong thì dùng observer `On<Ready>`.
- Shader dùng `@group(constants::MATERIAL_BIND_GROUP)`, không hard-code số group.
- Không tự đoán API không có trong cheatsheet: tra docs.rs của đúng phiên bản trước khi viết.
