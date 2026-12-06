---
title: "AI Engineer"
description: "Lộ trình 14 tuần từ con số 0 đến production: nền tảng LLM, prompt và API, RAG, context và memory, agent, LangGraph, MCP, eval, bảo mật và deploy, fine-tune, system design và phỏng vấn."
date: 2026-12-06
tags: [AI, LLM, RAG, Agent, Python]
---

## 0. Tổng quan

AI Engineer là kỹ sư phần mềm biết **dùng** mô hình có sẵn để xây sản phẩm: gọi API, nối dữ liệu, xây agent, đánh giá và vận hành. Khác ML Engineer, AI Engineer hiếm khi huấn luyện mô hình từ đầu. Việc chính là ghép LLM với dữ liệu, công cụ và hạ tầng sao cho chạy đúng, rẻ và ổn định.

Trang này gom bộ 11 chuyên đề thành một cheatsheet. Mỗi mục là một chuyên đề độc lập, đọc theo thứ tự từ 1 đến 11. Cuối mỗi mục có phần **Ghi nhớ** (5 dòng để ôn nhanh) và **Bài tập** (checklist và mini-project).

| Mục | Chuyên đề | Nội dung chính |
| --- | --- | --- |
| 1 | Nền tảng LLM | Token, embedding, Transformer, attention, sampling, context window, các bước huấn luyện, chọn mô hình |
| 2 | Prompt Engineering & LLM API | 6 thành phần prompt, kỹ thuật prompt, Python async, gọi API, streaming, structured output, tool calling, retry, chi phí |
| 3 | RAG & Vector Database | Pipeline RAG, parse tài liệu, chunking, HNSW, pgvector, hybrid search, rerank, RAG nâng cao, debug |
| 4 | Context Engineering & Memory | Giới hạn context, offloading, rolling summary, pinned constraints, 4 loại memory |
| 5 | AI Agent | Workflow vs agent, 5 mẫu workflow, vòng lặp ReAct, thiết kế tool, framework, multi-agent |
| 6 | Durable Execution với LangGraph | State graph, checkpoint, human-in-the-loop, idempotency key, resume sau sự cố |
| 7 | Model Context Protocol (MCP) | Host/client/server, Tools/Resources/Prompts, transport, phiên bản spec, A2A |
| 8 | Evaluation & Observability | Golden dataset, LLM-as-judge, 4 metric RAG, eval agent, CI gate, tracing |
| 9 | Bảo mật, độ tin cậy & Deploy | OWASP LLM Top 10, prompt injection, backoff, circuit breaker, FastAPI, Docker, cache |
| 10 | Fine-tuning & Self-hosting | Khi nào fine-tune, SFT/DPO, LoRA/QLoRA, quantization, VRAM, Ollama, vLLM |
| 11 | System Design, KPI & Sự nghiệp | Khung system design, KPI production, portfolio, câu hỏi phỏng vấn |

```mermaid
mindmap
  root((AI Engineer))
    Nền tảng
      1 LLM hoạt động thế nào
      2 Prompt và API
    Dữ liệu và ngữ cảnh
      3 RAG và Vector DB
      4 Context và Memory
    Agent
      5 Agent patterns
      6 Durable Execution
      7 MCP
    Vận hành
      8 Eval và Observability
      9 Bảo mật và Deploy
    Mô hình riêng
      10 Fine-tune và Self-host
    Sự nghiệp
      11 System Design và Phỏng vấn
```

### Lộ trình 14 tuần

Học 3–4 giờ mỗi ngày thì đi hết trong khoảng 14 tuần. Mỗi chặng kết thúc bằng một mini-project.

```mermaid
flowchart LR
    A["Tuần 1–2<br/>Mục 1–2<br/>→ Chatbot CLI"] --> B["Tuần 3–5<br/>Mục 3–4<br/>→ Hỏi đáp PDF"]
    B --> C["Tuần 6–9<br/>Mục 5–7<br/>→ Agent + MCP server"]
    C --> D["Tuần 10–12<br/>Mục 8–9<br/>→ Eval + deploy"]
    D --> E["Tuần 13<br/>Mục 10<br/>→ Model local"]
    E --> F["Tuần 14<br/>Mục 11<br/>→ Portfolio"]
```

### Quy ước

| Quy ước | Cách dùng |
| --- | --- |
| Thuật ngữ | Giữ tiếng Anh, giải thích tiếng Việt ở lần đầu xuất hiện |
| Code | Python 3.12, chú thích tiếng Việt |
| Tên model trong code | Chỉ là ví dụ. Xem trang Models của nhà cung cấp trước khi chạy |

> **Lưu ý:** API của OpenAI, Anthropic, LangGraph, Langfuse và MCP đổi vài tháng một lần. Code mẫu báo lỗi thì đối chiếu với docs chính thức đúng phiên bản bạn cài, và ghim phiên bản trong `requirements.txt` hoặc `pyproject.toml`.

## 1. Nền tảng LLM

LLM (Large Language Model) là một hàm đoán token tiếp theo. Mọi thứ khác (chat, gọi tool, viết code) đều xây trên việc đoán từng token một.

```mermaid
flowchart LR
    T["Văn bản"] --> TK["Tokenizer<br/>→ token id"] --> E["Embedding<br/>→ vector"] --> TR["N lớp Transformer<br/>(attention + MLP)"] --> L["Logits<br/>→ xác suất"] --> S["Sampling<br/>→ token mới"]
    S -. "nối vào, lặp lại" .-> TK
```

### Token

- **Token** là mảnh văn bản mô hình đọc được, thường là một phần của từ. Tiếng Anh khoảng 4 ký tự một token; tiếng Việt có dấu tốn token hơn, thường gấp 1,5–2 lần cùng nội dung tiếng Anh.
- Giá API, giới hạn context và tốc độ đều tính bằng token, không phải ký tự.
- Đếm token trước khi gửi: `tiktoken` cho mô hình OpenAI, endpoint đếm token của Anthropic cho Claude.

```python
import tiktoken

enc = tiktoken.get_encoding("o200k_base")  # bảng mã của dòng GPT-4o trở đi
ids = enc.encode("Xin chào, tôi là AI Engineer")
print(len(ids), ids[:5])
```

### Embedding

**Embedding** là vector số thực biểu diễn nghĩa của một đoạn văn. Hai đoạn gần nghĩa thì vector gần nhau, đo bằng **cosine similarity**. Đây là nền của tìm kiếm ngữ nghĩa và RAG (mục 3).

| Khái niệm | Ý nghĩa |
| --- | --- |
| Số chiều (dimension) | 384–3072. Nhiều chiều thì chính xác hơn nhưng tốn bộ nhớ |
| Cosine similarity | 1 là cùng hướng, 0 là không liên quan |
| Embedding model | Mô hình riêng, khác LLM sinh văn bản. Ví dụ `text-embedding-3-small`, `bge-m3`, `multilingual-e5` |

### Transformer và attention

- **Transformer** là kiến trúc của mọi LLM hiện nay: nhiều lớp chồng lên nhau, mỗi lớp có **self-attention** và một mạng **MLP**.
- **Attention** cho mỗi token "nhìn" các token trước nó và quyết định token nào quan trọng. Công thức gốc: `softmax(QKᵀ/√d)·V`.
- Chi phí attention tăng theo bình phương độ dài chuỗi, nên context dài vừa đắt vừa chậm.
- **KV cache** lưu Key/Value của các token đã xử lý để không phải tính lại. Đây là lý do token đầu ra chậm hơn token đầu vào và vì sao prompt caching rẻ.

### Sampling

Mô hình trả về phân phối xác suất; **sampling** chọn token từ phân phối đó.

| Tham số | Tác dụng | Gợi ý |
| --- | --- | --- |
| `temperature` | Thấp: chắc chắn, lặp lại. Cao: đa dạng, dễ bịa | 0–0,3 cho trích xuất, phân loại; 0,7–1 cho viết sáng tạo |
| `top_p` | Chỉ chọn trong nhóm token có tổng xác suất p | Chỉnh một trong hai, không chỉnh cả hai |
| `max_tokens` | Giới hạn độ dài đầu ra | Luôn đặt, để chặn chi phí |
| `stop` | Chuỗi dừng | Hữu ích khi tự parse đầu ra |
| `seed` | Lặp lại kết quả (không đảm bảo 100%) | Dùng khi debug, eval |

> **Lưu ý:** mô hình reasoning (suy luận trước khi trả lời) thường bỏ qua hoặc khoá `temperature`. Thay vào đó chỉnh mức `reasoning effort` hoặc ngân sách token suy nghĩ.

### Context window

**Context window** là tổng số token (đầu vào + đầu ra) mô hình xử lý được trong một lần gọi, hiện từ 128K đến hơn 1M token. Context lớn không có nghĩa dùng hết là tốt: thông tin ở giữa context dài dễ bị bỏ sót (**lost in the middle**), và mỗi token đều tốn tiền. Mục 4 nói cách quản lý.

### Các bước huấn luyện

```mermaid
flowchart LR
    P["Pre-training<br/>đoán token trên<br/>hàng nghìn tỷ token"] --> SFT["SFT<br/>học theo cặp<br/>câu hỏi–trả lời mẫu"] --> PREF["RLHF / DPO<br/>học theo sở thích<br/>của con người"] --> RL["RL với phần thưởng<br/>kiểm chứng được<br/>(code, toán) → reasoning"]
```

- **Base model** chỉ biết viết tiếp văn bản. **Instruct/chat model** đã qua SFT và RLHF nên biết làm theo lệnh.
- **Knowledge cutoff**: mô hình không biết sự kiện sau ngày dữ liệu huấn luyện. Cần dữ liệu mới thì dùng RAG hoặc tool tìm kiếm.
- **Hallucination** (bịa): mô hình luôn sinh ra thứ "nghe hợp lý", kể cả khi không biết. Giảm bằng cách đưa nguồn vào context và yêu cầu trích dẫn.

### Chọn mô hình

| Tiêu chí | Câu hỏi cần trả lời |
| --- | --- |
| Chất lượng | Mô hình nhỏ có đạt ngưỡng trên eval của chính bạn không? |
| Chi phí | Giá input/output mỗi 1M token × lưu lượng dự kiến |
| Độ trễ | TTFT (thời gian ra token đầu) và token/giây |
| Context | Có cần đọc cả tài liệu dài không? |
| Tính năng | Tool calling, structured output, ảnh, prompt caching, batch |
| Dữ liệu | Có được gửi dữ liệu ra ngoài không, hay phải self-host (mục 10)? |

Quy tắc thực dụng: **bắt đầu bằng mô hình mạnh để có baseline, rồi thử hạ xuống mô hình rẻ hơn khi đã có eval** (mục 8). Không chọn mô hình theo bảng xếp hạng chung; chọn theo eval trên dữ liệu của bạn.

### Ghi nhớ

1. LLM đoán từng token; mọi chi phí và giới hạn đều tính bằng token.
2. Embedding biến nghĩa thành vector; gần nghĩa thì gần nhau.
3. Attention tốn bình phương theo độ dài; context dài vừa đắt vừa dễ bỏ sót.
4. `temperature` thấp cho việc cần chính xác, cao cho việc sáng tạo.
5. Chọn mô hình bằng eval trên dữ liệu thật, không theo leaderboard.

### Bài tập

- [ ] Đếm token cùng một đoạn văn bằng tiếng Việt và tiếng Anh, so sánh.
- [ ] Tính cosine similarity giữa 5 câu bằng một embedding model, xem cặp nào gần nhất.
- [ ] Gọi cùng một prompt với `temperature` 0 và 1, mỗi mức 5 lần, ghi lại khác biệt.
- [ ] Lập bảng so sánh 3 mô hình theo giá, context, độ trễ.

## 2. Prompt Engineering & LLM API

Prompt là "code" của ứng dụng LLM: viết rõ ràng, có cấu trúc, có phiên bản và có test. Phần API là cách gọi mô hình từ Python một cách bền vững.

### 6 thành phần của một prompt

| Thành phần | Ví dụ |
| --- | --- |
| 1. Vai trò | "Bạn là trợ lý hỗ trợ khách hàng của cửa hàng sách." |
| 2. Nhiệm vụ | "Trả lời câu hỏi về đơn hàng dựa trên dữ liệu bên dưới." |
| 3. Ngữ cảnh | Dữ liệu đơn hàng, tài liệu chính sách, lịch sử chat |
| 4. Ràng buộc | "Chỉ dùng thông tin được cung cấp. Không hứa hoàn tiền." |
| 5. Định dạng đầu ra | "Trả về JSON theo schema…", "Tối đa 3 câu." |
| 6. Ví dụ | 1–3 cặp đầu vào/đầu ra mẫu (few-shot) |

```text
<role>Bạn là trợ lý phân loại ticket hỗ trợ.</role>
<task>Phân loại ticket vào đúng một nhãn.</task>
<labels>billing, bug, feature_request, other</labels>
<rules>
- Không chắc thì chọn other.
- Chỉ trả về tên nhãn, không giải thích.
</rules>
<examples>
Ticket: "Tôi bị trừ tiền hai lần" → billing
Ticket: "App crash khi mở camera" → bug
</examples>
<ticket>{ticket_text}</ticket>
```

> **Mẹo:** dùng thẻ XML hoặc tiêu đề Markdown để tách phần lệnh và phần dữ liệu. Mô hình phân biệt rõ hơn, và cũng giảm rủi ro prompt injection (mục 9).

### Kỹ thuật prompt

| Kỹ thuật | Khi nào dùng |
| --- | --- |
| Zero-shot | Việc đơn giản, mô hình đã giỏi sẵn |
| Few-shot | Cần định dạng hoặc giọng văn cụ thể |
| Chain-of-thought | Bài toán nhiều bước. Mô hình reasoning tự làm, không cần nhắc |
| Prompt chaining | Chia việc lớn thành nhiều lời gọi nhỏ, mỗi bước kiểm tra được |
| Self-consistency | Gọi nhiều lần, lấy đáp án đa số; đắt nhưng chính xác hơn |
| Prefill / output schema | Ép mô hình trả đúng định dạng |

Nguyên tắc chung: nói điều cần làm thay vì điều cấm, giải thích **lý do** của ràng buộc, đưa ví dụ biên (case khó), và đặt dữ liệu dài ở đầu, câu hỏi ở cuối.

### Python async

LLM API là I/O chậm (vài giây mỗi lời gọi). Dùng `asyncio` để gọi song song thay vì chờ tuần tự.

```python
import asyncio
from openai import AsyncOpenAI

client = AsyncOpenAI()  # đọc OPENAI_API_KEY từ biến môi trường
sem = asyncio.Semaphore(8)  # giới hạn 8 lời gọi cùng lúc để khỏi dính rate limit

async def classify(text: str) -> str:
    async with sem:
        resp = await client.responses.create(
            model="gpt-5-mini",  # ví dụ, kiểm tra tên model hiện hành
            input=f"Phân loại cảm xúc (positive/negative/neutral): {text}",
        )
        return resp.output_text.strip()

async def main():
    texts = ["Sản phẩm tuyệt vời", "Giao hàng quá chậm", "Bình thường"]
    results = await asyncio.gather(*(classify(t) for t in texts))
    print(results)

asyncio.run(main())
```

### Gọi API: OpenAI và Anthropic

```python
# OpenAI: Responses API
from openai import OpenAI

client = OpenAI()
resp = client.responses.create(
    model="gpt-5-mini",
    instructions="Bạn là trợ lý ngắn gọn.",  # tương đương system prompt
    input="Giải thích embedding trong 2 câu.",
)
print(resp.output_text)
```

```python
# Anthropic: Messages API
import anthropic

client = anthropic.Anthropic()  # đọc ANTHROPIC_API_KEY
msg = client.messages.create(
    model="claude-sonnet-5-5",  # ví dụ, kiểm tra tên model hiện hành
    max_tokens=512,             # bắt buộc với Anthropic
    system="Bạn là trợ lý ngắn gọn.",
    messages=[{"role": "user", "content": "Giải thích embedding trong 2 câu."}],
)
print(msg.content[0].text)
```

| Khác biệt | OpenAI | Anthropic |
| --- | --- | --- |
| System prompt | `instructions` hoặc message role `developer`/`system` | Tham số `system` riêng |
| `max_tokens` | Tuỳ chọn (`max_output_tokens`) | Bắt buộc |
| Đọc kết quả | `resp.output_text` | `msg.content[0].text` (list các block) |
| Usage | `resp.usage` | `msg.usage` |

> **Mẹo:** bọc lời gọi LLM trong một hàm/lớp của riêng bạn (`llm.complete(...)`). Đổi nhà cung cấp hay thêm log, retry, cache chỉ cần sửa một chỗ. Thư viện như LiteLLM làm sẵn việc này.

### Streaming

Streaming trả token dần dần, giảm độ trễ cảm nhận (người dùng thấy chữ sau vài trăm ms thay vì chờ cả câu).

```python
with client.messages.stream(
    model="claude-sonnet-5-5",
    max_tokens=1024,
    messages=[{"role": "user", "content": "Viết bài thơ 4 câu về Hà Nội."}],
) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)
```

Trên web, chuyển stream tới trình duyệt bằng **SSE** (Server-Sent Events), xem ví dụ FastAPI ở mục 9.

### Structured output

Đừng parse văn bản tự do bằng regex. Ép mô hình trả JSON theo schema, rồi validate bằng **Pydantic**.

```python
from pydantic import BaseModel
from openai import OpenAI

class Invoice(BaseModel):
    vendor: str
    total: float
    currency: str
    items: list[str]

client = OpenAI()
resp = client.responses.parse(
    model="gpt-5-mini",
    input="Trích xuất hoá đơn: Cửa hàng ABC, 2 bút, 1 vở, tổng 45.000 VND",
    text_format=Invoice,
)
invoice: Invoice = resp.output_parsed
print(invoice.total, invoice.currency)
```

Với nhà cung cấp khác, thư viện **Instructor** hoặc tham số `response_format`/JSON schema cho cùng kết quả. Luôn có nhánh xử lý khi validate thất bại (thử lại kèm thông báo lỗi).

### Tool calling

**Tool calling** (function calling): bạn mô tả hàm bằng JSON Schema, mô hình trả về "muốn gọi hàm X với tham số Y", **code của bạn** chạy hàm rồi gửi kết quả lại. Mô hình không tự chạy gì cả.

```mermaid
sequenceDiagram
    participant App
    participant LLM
    App->>LLM: câu hỏi + danh sách tool
    LLM-->>App: tool_use: get_weather(city="Huế")
    App->>App: chạy get_weather("Huế")
    App->>LLM: tool_result: "28°C, mưa"
    LLM-->>App: "Huế đang 28°C, có mưa."
```

```python
tools = [{
    "name": "get_weather",
    "description": "Lấy thời tiết hiện tại của một thành phố ở Việt Nam.",
    "input_schema": {
        "type": "object",
        "properties": {"city": {"type": "string", "description": "Tên thành phố"}},
        "required": ["city"],
    },
}]

messages = [{"role": "user", "content": "Huế hôm nay thế nào?"}]
resp = client.messages.create(model="claude-sonnet-5-5", max_tokens=512,
                              tools=tools, messages=messages)

if resp.stop_reason == "tool_use":
    call = next(b for b in resp.content if b.type == "tool_use")
    result = get_weather(**call.input)  # hàm Python của bạn
    messages += [
        {"role": "assistant", "content": resp.content},
        {"role": "user", "content": [
            {"type": "tool_result", "tool_use_id": call.id, "content": result}
        ]},
    ]
    final = client.messages.create(model="claude-sonnet-5-5", max_tokens=512,
                                   tools=tools, messages=messages)
    print(final.content[0].text)
```

### Retry và xử lý lỗi

| Lỗi | Mã | Xử lý |
| --- | --- | --- |
| Rate limit | 429 | Retry với exponential backoff + jitter, đọc header `retry-after` |
| Server quá tải | 500, 503, 529 | Retry, sau đó fallback sang model/nhà cung cấp khác |
| Timeout | — | Đặt timeout rõ ràng, retry |
| Request sai | 400 | **Không** retry; sửa code |
| Hết context | 400 | Cắt bớt context (mục 4) |
| Sai key | 401, 403 | Không retry; báo động |

SDK của OpenAI và Anthropic đã tự retry 2 lần với backoff; chỉnh bằng `max_retries` và `timeout` khi tạo client. Logic retry nâng cao ở mục 9.

### Chi phí

```text
chi phí = (token_vào × giá_vào + token_ra × giá_ra) / 1.000.000
```

- Token đầu ra đắt gấp 3–5 lần token đầu vào. Giới hạn `max_tokens`, yêu cầu trả lời ngắn.
- **Prompt caching**: phần đầu prompt giống nhau giữa các lần gọi (system prompt, tài liệu) được tính rẻ hơn nhiều. Đặt phần cố định ở đầu, phần thay đổi ở cuối.
- **Batch API**: việc không cần trả lời ngay (phân loại hàng loạt, eval) rẻ khoảng một nửa.
- **Model routing**: câu dễ cho model rẻ, câu khó cho model mạnh.
- Log `usage` của mọi lời gọi, tính chi phí theo người dùng và theo tính năng.

### Ghi nhớ

1. Prompt có 6 phần: vai trò, nhiệm vụ, ngữ cảnh, ràng buộc, định dạng, ví dụ.
2. Gọi API bằng async + semaphore; bọc mọi lời gọi trong một lớp của riêng bạn.
3. Cần dữ liệu có cấu trúc thì dùng structured output + Pydantic, không regex.
4. Tool calling: mô hình chỉ đề xuất, code của bạn mới chạy hàm.
5. Token ra đắt hơn token vào; prompt caching và batch giảm chi phí rõ rệt.

### Bài tập

- [ ] Viết lại một prompt tuỳ ý theo đủ 6 thành phần, so sánh kết quả trước/sau.
- [ ] Gọi song song 50 lời gọi bằng `asyncio.gather` + `Semaphore`.
- [ ] Trích xuất thông tin từ 10 email thành Pydantic model.
- [ ] Viết một tool `calculator` và cho mô hình gọi nó.
- [ ] **Mini-project: Chatbot CLI**: chat nhiều lượt có streaming, lưu lịch sử, in token và chi phí sau mỗi lượt, có ít nhất một tool.

## 3. RAG & Vector Database

**RAG** (Retrieval-Augmented Generation): tìm đoạn tài liệu liên quan rồi đưa vào prompt để mô hình trả lời dựa trên đó. Dùng khi mô hình cần dữ liệu riêng, dữ liệu mới, hoặc cần trích dẫn nguồn.

### Pipeline RAG

```mermaid
flowchart TB
    subgraph Indexing["Indexing (chạy trước, offline)"]
        D["Tài liệu<br/>PDF, HTML, DOCX"] --> PA["Parse"] --> CH["Chunking"] --> EM["Embedding"] --> VDB[("Vector DB")]
    end
    subgraph Query["Truy vấn (mỗi câu hỏi)"]
        Q["Câu hỏi"] --> QE["Embedding câu hỏi"] --> RET["Retrieve top-k"] --> RR["Rerank"] --> GEN["LLM sinh câu trả lời<br/>kèm trích dẫn"]
    end
    VDB --> RET
```

### Parse tài liệu

Chất lượng RAG phụ thuộc phần lớn vào bước parse. Rác vào thì rác ra.

| Loại | Công cụ |
| --- | --- |
| PDF văn bản | `pymupdf`, `pdfplumber` |
| PDF phức tạp (bảng, nhiều cột, scan) | Docling, Unstructured, LlamaParse, hoặc mô hình có thị giác |
| HTML | `trafilatura`, BeautifulSoup |
| Office | `python-docx`, Docling, MarkItDown |

Giữ lại **metadata** (tên file, trang, tiêu đề mục, ngày) cho từng đoạn: dùng để lọc, trích dẫn và debug.

### Chunking

| Chiến lược | Mô tả | Khi nào dùng |
| --- | --- | --- |
| Fixed-size | Cắt mỗi N token, chồng lấn (overlap) 10–20% | Baseline nhanh |
| Recursive | Cắt theo đoạn → câu → từ cho tới khi vừa kích thước | Mặc định tốt cho văn bản thường |
| Theo cấu trúc | Cắt theo heading Markdown, mục, hàm (với code) | Tài liệu kỹ thuật, có cấu trúc rõ |
| Semantic | Cắt khi nghĩa giữa các câu đổi nhiều | Văn bản dài, ít cấu trúc |
| Parent–child | Tìm bằng chunk nhỏ, đưa vào prompt chunk cha lớn | Cần vừa chính xác vừa đủ ngữ cảnh |

Điểm khởi đầu hợp lý: **300–800 token mỗi chunk, overlap khoảng 15%**, rồi chỉnh theo eval. Thêm tiêu đề tài liệu và tiêu đề mục vào đầu mỗi chunk (**contextual chunk header**) giúp truy xuất tốt hơn đáng kể.

### Vector index và HNSW

Tìm chính xác (so với mọi vector) quá chậm khi có hàng triệu vector, nên dùng **ANN** (Approximate Nearest Neighbor).

- **HNSW** (Hierarchical Navigable Small World): đồ thị nhiều tầng, tầng trên thưa để nhảy xa, tầng dưới dày để tìm kỹ. Nhanh, recall cao, tốn RAM.
- Tham số chính: `m` (số cạnh mỗi nút), `ef_construction` (độ kỹ khi xây), `ef_search` (độ kỹ khi tìm). Tăng thì chính xác hơn nhưng chậm hơn.
- **IVF**: chia vector thành cụm, chỉ tìm trong vài cụm gần nhất. Ít RAM hơn HNSW, recall thấp hơn một chút.

| Vector DB | Khi nào chọn |
| --- | --- |
| pgvector (PostgreSQL) | Đã có Postgres, dưới vài chục triệu vector, cần join với dữ liệu nghiệp vụ |
| Qdrant, Weaviate, Milvus | Cần scale lớn, lọc metadata phức tạp, hybrid search có sẵn |
| Chroma, LanceDB | Prototype, chạy local |
| Elasticsearch / OpenSearch | Đã có hạ tầng tìm kiếm full-text |

### pgvector

```sql
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE chunks (
    id        bigserial PRIMARY KEY,
    doc_id    text NOT NULL,
    content   text NOT NULL,
    metadata  jsonb,
    embedding vector(1536)   -- đúng số chiều của embedding model
);

-- Index HNSW theo cosine
CREATE INDEX ON chunks USING hnsw (embedding vector_cosine_ops);

-- Tìm 5 đoạn gần nhất; <=> là khoảng cách cosine
SELECT id, content, 1 - (embedding <=> $1) AS score
FROM chunks
WHERE metadata->>'lang' = 'vi'
ORDER BY embedding <=> $1
LIMIT 5;
```

### Hybrid search và rerank

- Vector search giỏi tìm theo nghĩa nhưng hụt với mã sản phẩm, tên riêng, số hiệu. **BM25** (tìm theo từ khoá) bù chỗ đó.
- **Hybrid search** = vector + BM25, ghép kết quả bằng **RRF** (Reciprocal Rank Fusion): `score = Σ 1/(60 + rank)`.
- **Rerank**: lấy rộng (top 30–50), rồi dùng cross-encoder (Cohere Rerank, `bge-reranker`, …) chấm lại từng cặp câu hỏi–đoạn văn và giữ top 5. Thường là cách tăng chất lượng rẻ nhất.

```python
def rrf(result_lists: list[list[str]], k: int = 60) -> list[str]:
    """Ghép nhiều danh sách id đã xếp hạng bằng Reciprocal Rank Fusion."""
    scores: dict[str, float] = {}
    for results in result_lists:
        for rank, doc_id in enumerate(results):
            scores[doc_id] = scores.get(doc_id, 0) + 1 / (k + rank + 1)
    return sorted(scores, key=scores.get, reverse=True)

ids = rrf([vector_search(q, 30), bm25_search(q, 30)])[:30]
top = rerank(q, ids)[:5]
```

### Prompt sinh câu trả lời

```text
Trả lời câu hỏi CHỈ dựa trên các tài liệu bên dưới.
Mỗi ý phải kèm trích dẫn dạng [số].
Nếu tài liệu không đủ thông tin, nói "Tôi không tìm thấy thông tin này".

<documents>
[1] (chinh-sach.pdf, tr.3) ...
[2] (faq.md#doi-tra) ...
</documents>

<question>{question}</question>
```

### RAG nâng cao

| Kỹ thuật | Ý tưởng |
| --- | --- |
| Query rewriting | LLM viết lại câu hỏi mơ hồ hoặc phụ thuộc lịch sử chat thành câu độc lập |
| Multi-query | Sinh 3–5 cách hỏi khác, tìm cho từng cách rồi gộp |
| HyDE | Cho LLM viết câu trả lời giả định, dùng nó để tìm |
| Contextual retrieval | LLM viết 1–2 câu bối cảnh cho từng chunk trước khi embedding |
| Metadata filter | Lọc theo ngày, phòng ban, quyền truy cập trước khi tìm |
| Agentic RAG | Agent tự quyết định khi nào tìm, tìm gì, tìm thêm lần nữa (mục 5) |
| GraphRAG | Dựng đồ thị thực thể để trả lời câu hỏi tổng hợp nhiều tài liệu |

> **Lưu ý:** context dài không thay thế được RAG. Nhét cả kho tài liệu vào prompt thì đắt, chậm, dễ "lost in the middle" và không phân quyền được.

### Debug RAG

Sai ở đâu thì sửa ở đó. Tách hai câu hỏi:

1. **Retrieval có lấy đúng đoạn không?** In ra top-k cho câu hỏi lỗi. Nếu đoạn đúng không có mặt: lỗi parse, chunking, embedding, hoặc cần hybrid/rerank.
2. **Có đoạn đúng mà vẫn trả lời sai?** Lỗi ở prompt hoặc model: đoạn đúng bị chìm giữa nhiều đoạn nhiễu, prompt không ép trích dẫn, model quá yếu.

| Triệu chứng | Nguyên nhân thường gặp |
| --- | --- |
| Không tìm được mã, tên riêng | Thiếu BM25/hybrid |
| Đoạn tìm được bị cụt nghĩa | Chunk quá nhỏ, cắt giữa bảng |
| Trả lời đúng nhưng nguồn cũ | Thiếu metadata ngày, không xoá bản cũ khi cập nhật |
| Bịa khi không có thông tin | Prompt chưa cho phép nói "không biết" |
| Bảng trong PDF bị vỡ | Parser yếu; đổi sang Docling hoặc mô hình thị giác |

### Ghi nhớ

1. RAG = tìm đoạn liên quan + đưa vào prompt + bắt trích dẫn.
2. Parse và chunking quyết định phần lớn chất lượng.
3. pgvector đủ cho hầu hết dự án vừa và nhỏ.
4. Hybrid search + rerank là nâng cấp rẻ và hiệu quả nhất.
5. Debug bằng cách tách lỗi retrieval và lỗi generation.

### Bài tập

- [ ] So sánh chunk 200, 500, 1000 token trên cùng 20 câu hỏi.
- [ ] Dựng pgvector bằng Docker, nạp 1.000 chunk, đo thời gian tìm có và không có index HNSW.
- [ ] Thêm BM25 + RRF, đo recall@5 trước và sau.
- [ ] **Mini-project: Hỏi đáp PDF**: tải PDF lên, hỏi bằng tiếng Việt, câu trả lời có trích dẫn số trang, trả lời "không biết" khi không có thông tin.

## 4. Context Engineering & Memory

**Context engineering** là việc chọn đúng thứ đưa vào context ở mỗi lần gọi: không thiếu thông tin cần thiết, không thừa thứ gây nhiễu. Với agent chạy nhiều bước, đây là kỹ năng quan trọng hơn viết prompt.

### Giới hạn context

Context là tài nguyên có hạn, kể cả khi cửa sổ lên tới 1M token:

- **Chi phí và độ trễ** tăng theo số token đầu vào ở mỗi lượt.
- **Context rot**: context càng dài, chất lượng càng giảm, mô hình dễ bỏ sót chỉ dẫn hoặc dính vào thông tin cũ.
- **Nhiễu**: kết quả tool dài, log lỗi, tài liệu không liên quan làm mô hình mất tập trung.

```mermaid
flowchart LR
    subgraph Context["Context của một lần gọi"]
        S["System prompt<br/>+ pinned constraints"]
        M["Memory liên quan"]
        T["Mô tả tool"]
        H["Tóm tắt lịch sử<br/>+ vài lượt gần nhất"]
        R["Kết quả tool / RAG<br/>(đã rút gọn)"]
        U["Câu hỏi hiện tại"]
    end
```

### Các kỹ thuật chính

| Kỹ thuật | Cách làm |
| --- | --- |
| **Offloading** | Kết quả tool lớn ghi ra file/DB, chỉ đưa vào context đường dẫn và tóm tắt. Agent cần thì đọc lại |
| **Rolling summary** | Giữ N lượt gần nhất nguyên văn; lượt cũ hơn gộp thành bản tóm tắt cập nhật dần |
| **Pinned constraints** | Ràng buộc quan trọng (mục tiêu, quy tắc, quyết định đã chốt) ghim ở đầu, không bao giờ bị tóm tắt mất |
| **Trimming** | Cắt kết quả tool dài (chỉ giữ dòng lỗi, top-k), xoá ảnh/file cũ khỏi lịch sử |
| **Retrieval theo nhu cầu** | Không nạp hết tài liệu; để agent gọi tool tìm khi cần |
| **Sub-agent** | Việc phụ tốn nhiều context giao cho agent con, chỉ nhận lại kết quả gọn |
| **Sắp xếp cho cache** | Phần cố định ở đầu, phần thay đổi ở cuối để tận dụng prompt caching |

```python
def build_messages(state, max_recent: int = 6):
    """Ghép context: ràng buộc ghim + tóm tắt + vài lượt gần nhất."""
    system = BASE_PROMPT + "\n\n<pinned>\n" + "\n".join(state.pinned) + "\n</pinned>"
    if state.summary:
        system += f"\n\n<summary>{state.summary}</summary>"
    return system, state.history[-max_recent:]

async def maybe_summarize(state, max_recent: int = 6):
    """Lịch sử dài quá thì gộp phần cũ vào bản tóm tắt."""
    if len(state.history) <= max_recent * 2:
        return
    old, state.history = state.history[:-max_recent], state.history[-max_recent:]
    state.summary = await llm.complete(
        f"Cập nhật bản tóm tắt.\nTóm tắt cũ: {state.summary}\n"
        f"Hội thoại mới: {old}\nGiữ lại: quyết định, sự kiện, việc còn dở."
    )
```

### 4 loại memory

| Loại | Lưu gì | Ví dụ | Cách lưu |
| --- | --- | --- | --- |
| **Working** (ngắn hạn) | Hội thoại và trạng thái của phiên hiện tại | 6 lượt chat gần nhất | Trong context, checkpoint (mục 6) |
| **Episodic** | Sự kiện, trải nghiệm đã qua | "Tuần trước user báo lỗi thanh toán" | Log + vector search theo thời gian |
| **Semantic** | Sự thật về người dùng, thế giới | "User dùng Python, thích trả lời ngắn" | Bảng key-value, profile, vector DB |
| **Procedural** | Cách làm việc, quy tắc | "Luôn chạy test trước khi commit" | System prompt, file hướng dẫn, skill |

Vòng đời memory dài hạn: **trích xuất** (LLM rút sự thật đáng nhớ sau mỗi phiên) → **hợp nhất** (gộp trùng, sửa mâu thuẫn, ghi đè cái cũ) → **truy xuất** (lấy đúng cái liên quan vào context) → **quên** (xoá cái lỗi thời).

> **Lưu ý:** memory là dữ liệu cá nhân. Cho người dùng xem, sửa, xoá memory của họ, và không lưu thông tin nhạy cảm khi không cần.

### Ghi nhớ

1. Context là tài nguyên hữu hạn; càng dài càng đắt, chậm và dễ sai.
2. Kết quả lớn thì offload ra ngoài, chỉ giữ đường dẫn và tóm tắt.
3. Rolling summary + vài lượt gần nhất là mặc định tốt cho chat dài.
4. Ràng buộc quan trọng phải ghim, không để bị tóm tắt mất.
5. 4 loại memory: working, episodic, semantic, procedural.

### Bài tập

- [ ] Thêm rolling summary vào chatbot CLI, chat 50 lượt rồi kiểm tra bot còn nhớ thông tin ở lượt 2 không.
- [ ] Viết bước trích xuất memory "sự thật về người dùng" sau mỗi phiên, lưu vào SQLite.
- [ ] Đo token đầu vào mỗi lượt trước và sau khi áp dụng trimming.

## 5. AI Agent

**Agent** là hệ thống trong đó LLM tự quyết định bước tiếp theo và gọi tool trong một vòng lặp cho tới khi xong việc. **Workflow** là các bước do code định sẵn. Bắt đầu bằng workflow; chỉ dùng agent khi số bước và thứ tự bước thật sự không đoán trước được.

| | Workflow | Agent |
| --- | --- | --- |
| Ai quyết định luồng | Code | LLM |
| Dự đoán được | Cao | Thấp |
| Chi phí, độ trễ | Thấp, ổn định | Cao, dao động |
| Debug | Dễ | Khó |
| Hợp với | Việc lặp lại, quy trình rõ | Việc mở, nhiều nhánh (nghiên cứu, sửa code) |

### 5 mẫu workflow

```mermaid
flowchart TB
    subgraph C["1. Prompt chaining"]
        c1[LLM 1] --> g{Kiểm tra} --> c2[LLM 2]
    end
    subgraph R["2. Routing"]
        r0[Phân loại] --> r1[Xử lý A]
        r0 --> r2[Xử lý B]
    end
    subgraph P["3. Parallelization"]
        p1[LLM] --> pa[Gộp]
        p2[LLM] --> pa
    end
    subgraph O["4. Orchestrator–workers"]
        o0[Orchestrator] --> w1[Worker]
        o0 --> w2[Worker]
    end
    subgraph E["5. Evaluator–optimizer"]
        e1[Generator] --> e2[Evaluator]
        e2 -- "góp ý" --> e1
    end
```

| Mẫu | Dùng khi | Ví dụ |
| --- | --- | --- |
| Prompt chaining | Việc chia được thành bước cố định | Viết dàn ý → kiểm tra → viết bài |
| Routing | Đầu vào thuộc nhiều loại cần xử lý khác nhau | Ticket hỏi giá → model rẻ; ticket kỹ thuật → model mạnh |
| Parallelization | Các phần độc lập, hoặc cần bỏ phiếu | Kiểm duyệt nội dung theo 3 tiêu chí song song |
| Orchestrator–workers | Không biết trước có bao nhiêu việc con | Sửa code nhiều file |
| Evaluator–optimizer | Có tiêu chí đánh giá rõ, sửa dần được | Dịch thuật, viết lại cho đạt yêu cầu |

### Vòng lặp ReAct

**ReAct** (Reason + Act): suy nghĩ → gọi tool → quan sát kết quả → lặp lại. Mọi agent hiện nay về cơ bản là vòng lặp này.

```python
MAX_STEPS = 15

async def run_agent(task: str) -> str:
    messages = [{"role": "user", "content": task}]
    for step in range(MAX_STEPS):  # luôn có giới hạn số bước
        resp = await client.messages.create(
            model="claude-sonnet-5-5", max_tokens=2048,
            system=AGENT_PROMPT, tools=TOOLS, messages=messages,
        )
        messages.append({"role": "assistant", "content": resp.content})

        if resp.stop_reason != "tool_use":
            return "".join(b.text for b in resp.content if b.type == "text")

        results = []
        for block in resp.content:
            if block.type == "tool_use":
                try:
                    out = await TOOL_IMPL[block.name](**block.input)
                    results.append({"type": "tool_result", "tool_use_id": block.id,
                                    "content": str(out)[:4000]})  # cắt bớt kết quả dài
                except Exception as e:
                    # trả lỗi cho model tự sửa, không làm sập vòng lặp
                    results.append({"type": "tool_result", "tool_use_id": block.id,
                                    "content": f"Lỗi: {e}", "is_error": True})
        messages.append({"role": "user", "content": results})
    return "Dừng: vượt quá số bước cho phép."
```

### Thiết kế tool

Tool là giao diện giữa agent và thế giới; viết cho LLM đọc, như viết API cho đồng nghiệp mới.

- **Tên và mô tả rõ**: nói tool làm gì, khi nào dùng, khi nào không dùng, đầu ra trông thế nào.
- **Ít mà chất**: một tool `search_orders(query, status, date_from)` tốt hơn năm tool CRUD sát bảng DB.
- **Tham số chặt**: dùng `enum`, kiểu cụ thể, mô tả từng trường. Kiểm tra lại đầu vào trong code.
- **Đầu ra gọn**: trả về thông tin agent cần, có phân trang, không đổ nguyên JSON 50 KB.
- **Lỗi có ích**: "Không có đơn hàng `A123`. Mã đơn có dạng `DH-xxxxxx`" thay vì `KeyError`.
- **Quyền tối thiểu**: tool đọc tách khỏi tool ghi; hành động nguy hiểm (xoá, gửi, thanh toán) cần người duyệt (mục 6).
- **Idempotent** khi có thể: gọi lại hai lần không gây hậu quả hai lần.

### Framework

| Framework | Đặc điểm |
| --- | --- |
| Tự viết (SDK thuần) | Ít phụ thuộc, hiểu hết; đủ cho agent một vòng lặp |
| LangGraph | Đồ thị trạng thái, checkpoint, human-in-the-loop; hợp production (mục 6) |
| OpenAI Agents SDK | Gọn, có handoff giữa agent, guardrail, tracing |
| Claude Agent SDK | Vòng lặp agent của Claude Code: tool file, shell, MCP, sub-agent |
| PydanticAI | Kiểu dữ liệu chặt, dependency injection, hợp người quen FastAPI |
| CrewAI, AutoGen | Multi-agent theo vai trò, prototype nhanh |

Lời khuyên: hiểu vòng lặp ReAct bằng cách tự viết trước, rồi mới chọn framework khi cần checkpoint, tracing hay multi-agent.

### Multi-agent

- **Khi nào nên**: việc chia được thành phần độc lập chạy song song (nghiên cứu nhiều nguồn), hoặc mỗi phần cần context/tool riêng biệt.
- **Khi nào không**: các bước phụ thuộc chặt vào nhau, cần chia sẻ nhiều ngữ cảnh. Multi-agent tốn token gấp nhiều lần và khó debug.
- **Mô hình phổ biến**: một orchestrator giao việc cho các sub-agent, mỗi sub-agent có context sạch và trả về bản tóm tắt.
- Truyền việc cho sub-agent phải đủ rõ: mục tiêu, phạm vi, định dạng kết quả, giới hạn công sức.

### Ghi nhớ

1. Bắt đầu bằng workflow; chỉ dùng agent khi luồng không đoán trước được.
2. 5 mẫu: chaining, routing, parallelization, orchestrator–workers, evaluator–optimizer.
3. Agent = vòng lặp ReAct có giới hạn số bước và xử lý lỗi tool.
4. Tool tốt: ít, rõ, đầu ra gọn, lỗi có hướng dẫn, quyền tối thiểu.
5. Multi-agent chỉ đáng khi việc tách được song song; nó tốn token hơn nhiều.

### Bài tập

- [ ] Tự viết vòng lặp ReAct không dùng framework, có 3 tool: tìm web, đọc URL, ghi file.
- [ ] Viết lại một tool có mô tả kém, so sánh tỉ lệ agent gọi đúng.
- [ ] Cài mẫu routing: phân loại câu hỏi rồi chuyển sang model rẻ hoặc mạnh.

## 6. Durable Execution với LangGraph

Agent production chạy nhiều phút, gọi nhiều API, có lúc phải chờ người duyệt. **Durable execution** nghĩa là lưu trạng thái sau mỗi bước để khi sập (deploy, timeout, lỗi mạng) có thể chạy tiếp từ chỗ dừng thay vì làm lại từ đầu.

### State graph

LangGraph mô tả agent là đồ thị: **node** là hàm xử lý, **edge** là bước chuyển, **state** là dữ liệu chung đi qua các node.

```python
from typing import Annotated, TypedDict
from langgraph.graph import StateGraph, START, END
from langgraph.graph.message import add_messages

class State(TypedDict):
    messages: Annotated[list, add_messages]  # reducer: nối thêm, không ghi đè
    approved: bool

def call_model(state: State):
    resp = llm_with_tools.invoke(state["messages"])
    return {"messages": [resp]}

def route(state: State):
    last = state["messages"][-1]
    return "tools" if last.tool_calls else END

builder = StateGraph(State)
builder.add_node("model", call_model)
builder.add_node("tools", tool_node)
builder.add_edge(START, "model")
builder.add_conditional_edges("model", route, ["tools", END])
builder.add_edge("tools", "model")
```

```mermaid
flowchart LR
    S((START)) --> M[model]
    M -- "có tool_calls" --> T[tools]
    T --> M
    M -- "không" --> E((END))
```

### Checkpoint

**Checkpointer** lưu state sau mỗi bước, gắn với một `thread_id`. Gọi lại với cùng `thread_id` là tiếp tục cuộc hội thoại hoặc tiến trình đó.

```python
from langgraph.checkpoint.postgres import PostgresSaver

with PostgresSaver.from_conn_string(DB_URL) as checkpointer:
    checkpointer.setup()  # tạo bảng lần đầu
    graph = builder.compile(checkpointer=checkpointer)

    config = {"configurable": {"thread_id": "order-42"}}
    graph.invoke({"messages": [("user", "Hoàn tiền đơn 42")]}, config)

    # Xem state, lịch sử các checkpoint
    print(graph.get_state(config).values)
```

| Checkpointer | Dùng cho |
| --- | --- |
| `InMemorySaver` | Test, notebook |
| `SqliteSaver` | Chạy local, một tiến trình |
| `PostgresSaver` | Production, nhiều worker |

### Human-in-the-loop

Dừng graph trước hành động quan trọng, chờ người duyệt, rồi chạy tiếp, có khi sau vài giờ.

```python
from langgraph.types import interrupt, Command

def refund(state: State):
    decision = interrupt({            # dừng ở đây, state được lưu lại
        "action": "refund",
        "amount": state["amount"],
        "question": "Duyệt hoàn tiền?",
    })
    if decision != "approve":
        return {"messages": [("assistant", "Đã huỷ hoàn tiền.")]}
    payment_api.refund(state["order_id"], idempotency_key=state["refund_key"])
    return {"messages": [("assistant", "Đã hoàn tiền.")]}

# Lần chạy đầu dừng ở interrupt; giao diện hiện nút duyệt cho người
graph.invoke(inputs, config)

# Khi người bấm duyệt (có thể ở request khác, server khác)
graph.invoke(Command(resume="approve"), config)
```

> **Lưu ý:** khi resume, node chứa `interrupt` **chạy lại từ đầu**. Mọi thứ trước `interrupt` trong node đó phải không có tác dụng phụ, hoặc phải idempotent.

### Idempotency key

Sau sự cố, một bước có thể bị chạy lại. Hành động có tác dụng phụ (trừ tiền, gửi email, tạo đơn) phải dùng **idempotency key**: một mã duy nhất cho mỗi hành động, để bên nhận bỏ qua lần gọi trùng.

```python
import uuid

def plan_refund(state: State):
    # Tạo key một lần ở bước trước, lưu vào state (đã checkpoint)
    return {"refund_key": state.get("refund_key") or str(uuid.uuid4())}

# Bên dịch vụ của bạn: kiểm tra key trước khi làm
def do_refund(order_id: str, key: str):
    if db.exists("refunds", key=key):
        return db.get("refunds", key=key)       # đã làm rồi, trả kết quả cũ
    result = gateway.refund(order_id)
    db.insert("refunds", key=key, result=result)
    return result
```

### Resume sau sự cố

| Tình huống | Cách xử lý |
| --- | --- |
| Worker sập giữa chừng | Gọi lại `graph.invoke(None, config)` với cùng `thread_id`: chạy tiếp từ checkpoint cuối |
| Bước lỗi vì API ngoài | Retry trong node (`RetryPolicy`), hết retry thì lưu lỗi vào state và dừng |
| Muốn quay lại bước trước | `graph.get_state_history(config)` lấy checkpoint cũ, chạy tiếp từ đó (time travel) |
| Sửa state bằng tay | `graph.update_state(config, values)` rồi resume |

Nguyên tắc: **mỗi node nhỏ, làm một việc, có tác dụng phụ thì idempotent**. Node càng nhỏ thì chạy lại càng rẻ.

### Ghi nhớ

1. Durable execution = lưu state sau mỗi bước để chạy tiếp được sau sự cố.
2. LangGraph: node, edge, state; reducer quyết định cách gộp state.
3. Checkpointer + `thread_id` là chìa khoá để resume và chat nhiều lượt.
4. `interrupt` + `Command(resume=...)` cho human-in-the-loop; node chạy lại từ đầu khi resume.
5. Mọi tác dụng phụ phải có idempotency key.

### Bài tập

- [ ] Chuyển agent ReAct ở mục 5 sang LangGraph, dùng `SqliteSaver`.
- [ ] Thêm bước duyệt trước khi agent ghi file; tắt tiến trình lúc đang chờ duyệt, bật lại và resume.
- [ ] Giả lập lỗi mạng ở một node, kiểm tra hành động không bị thực hiện hai lần.

## 7. Model Context Protocol (MCP)

**MCP** là giao thức mở chuẩn hoá cách ứng dụng AI kết nối với tool và dữ liệu bên ngoài. Viết một MCP server một lần, dùng được trong mọi host hỗ trợ MCP (Claude, ChatGPT, Cursor, VS Code, …) thay vì viết tích hợp riêng cho từng nơi.

### Kiến trúc host / client / server

```mermaid
flowchart LR
    subgraph Host["Host (Claude Desktop, IDE, app của bạn)"]
        LLM["LLM"]
        C1["MCP client 1"]
        C2["MCP client 2"]
    end
    C1 <-- "JSON-RPC<br/>stdio" --> S1["MCP server<br/>filesystem (local)"]
    C2 <-- "JSON-RPC<br/>Streamable HTTP" --> S2["MCP server<br/>GitHub (remote)"]
    S2 --> API[("GitHub API")]
```

- **Host**: ứng dụng người dùng tương tác, chứa LLM, quản lý quyền.
- **Client**: nằm trong host, mỗi client giữ kết nối 1–1 với một server.
- **Server**: chương trình cung cấp tool, dữ liệu, prompt. Có thể chạy local hoặc remote.
- Giao tiếp bằng **JSON-RPC 2.0**. Khi kết nối, hai bên thoả thuận phiên bản và khả năng (`initialize`).

### Tools, Resources, Prompts

| Primitive | Ai điều khiển | Ý nghĩa | Ví dụ |
| --- | --- | --- | --- |
| **Tools** | Model | Hàm LLM tự quyết định gọi | `create_issue`, `query_db` |
| **Resources** | Ứng dụng | Dữ liệu đọc được, định danh bằng URI | `file:///README.md`, `db://schema` |
| **Prompts** | Người dùng | Mẫu prompt có tham số, thường hiện như slash command | `/review-pr`, `/summarize` |

Phía client cũng cung cấp khả năng cho server: **sampling** (server nhờ host gọi LLM), **elicitation** (server hỏi thêm thông tin từ người dùng), **roots** (thư mục server được phép làm việc).

### Viết MCP server bằng Python

```python
# server.py — cần: pip install "mcp[cli]"
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("notes")

NOTES: dict[str, str] = {}

@mcp.tool()
def add_note(title: str, content: str) -> str:
    """Thêm hoặc ghi đè một ghi chú theo tiêu đề."""
    NOTES[title] = content
    return f"Đã lưu ghi chú '{title}'."

@mcp.tool()
def search_notes(keyword: str) -> list[str]:
    """Tìm tiêu đề các ghi chú có chứa từ khoá (không phân biệt hoa thường)."""
    k = keyword.lower()
    return [t for t, c in NOTES.items() if k in t.lower() or k in c.lower()]

@mcp.resource("notes://{title}")
def read_note(title: str) -> str:
    """Nội dung một ghi chú."""
    return NOTES.get(title, "Không tìm thấy.")

@mcp.prompt()
def summarize_notes() -> str:
    """Prompt tóm tắt mọi ghi chú."""
    return "Tóm tắt các ghi chú sau thành 5 gạch đầu dòng:\n" + "\n".join(NOTES.values())

if __name__ == "__main__":
    mcp.run()  # mặc định stdio; mcp.run(transport="streamable-http") cho remote
```

Thử bằng **MCP Inspector**: `npx @modelcontextprotocol/inspector python server.py`. Docstring và type hint trở thành mô tả và schema của tool, nên viết kỹ như ở mục 5.

### Transport

| Transport | Dùng khi | Ghi chú |
| --- | --- | --- |
| **stdio** | Server chạy local, host khởi động nó như tiến trình con | Đơn giản nhất, không cần mạng. Không in log ra stdout (làm hỏng giao thức), ghi log ra stderr |
| **Streamable HTTP** | Server remote, nhiều người dùng | Một endpoint HTTP, có thể stream bằng SSE. Thay cho transport HTTP+SSE cũ |

Server remote cần xác thực: spec dùng **OAuth 2.1**, MCP server đóng vai resource server, xác thực token do authorization server cấp.

### Phiên bản spec

Spec MCP đặt tên phiên bản theo ngày (dạng `YYYY-MM-DD`) và ra bản mới vài lần mỗi năm; bộ tài liệu gốc soạn theo bản **2026-07-28**. Các mốc đáng nhớ trước đó:

| Bản | Thay đổi đáng nhớ |
| --- | --- |
| 2025-03-26 | Streamable HTTP thay HTTP+SSE, khung xác thực OAuth 2.1, tool annotations |
| 2025-06-18 | Structured tool output, elicitation, MCP server là OAuth resource server, bỏ JSON-RPC batching |
| 2025-11-25 trở đi | Tiếp tục mở rộng xác thực, tác vụ chạy dài, hệ thống extension |

> **Mẹo:** khi đọc code MCP trên mạng, xem nó viết cho bản spec nào. Code dùng transport "SSE" riêng là cách cũ. Luôn đối chiếu changelog trên modelcontextprotocol.io với SDK bạn cài.

### Bảo mật MCP

- Chỉ cài server từ nguồn tin cậy; server có thể đọc file, gọi API thay bạn.
- **Tool poisoning**: mô tả tool chứa chỉ dẫn độc hại nhắm vào LLM. Đọc mô tả tool trước khi bật.
- Kết quả tool (trang web, email, issue) có thể chứa prompt injection (mục 9).
- Cấp quyền tối thiểu: token chỉ đọc khi chỉ cần đọc, giới hạn thư mục bằng roots.
- Host nên hỏi người dùng trước khi chạy tool có tác dụng phụ.

### A2A

**A2A** (Agent2Agent) là giao thức để các agent ở hệ thống khác nhau giao việc cho nhau. MCP nối **agent với tool**; A2A nối **agent với agent**.

| | MCP | A2A |
| --- | --- | --- |
| Nối | Agent ↔ tool/dữ liệu | Agent ↔ agent |
| Đơn vị | Tool, resource, prompt | Task, message, artifact |
| Mô tả khả năng | Danh sách tool | **Agent Card** (JSON mô tả kỹ năng, endpoint, xác thực) |
| Tác vụ dài | Hạn chế | Có trạng thái task, cập nhật qua stream hoặc webhook |

### Ghi nhớ

1. MCP chuẩn hoá kết nối giữa ứng dụng AI và tool/dữ liệu: viết một lần, dùng nhiều host.
2. Host chứa client, mỗi client nối 1–1 với một server, nói JSON-RPC.
3. Tools do model gọi, Resources do app đọc, Prompts do người dùng chọn.
4. stdio cho local, Streamable HTTP + OAuth cho remote.
5. MCP nối agent với tool; A2A nối agent với agent.

### Bài tập

- [ ] Viết MCP server có 2 tool và 1 resource, thử bằng MCP Inspector.
- [ ] Gắn server vào Claude Desktop hoặc VS Code qua file cấu hình.
- [ ] Chuyển server sang Streamable HTTP, gọi từ một client Python tự viết.
- [ ] **Mini-project: Agent + MCP server**: agent LangGraph dùng MCP server của bạn (ví dụ quản lý ghi chú hoặc truy vấn SQLite), có bước duyệt trước khi ghi.

## 8. Evaluation & Observability

Không đo thì không biết thay prompt hay đổi model là tốt lên hay tệ đi. **Eval** là bộ test của ứng dụng LLM; **observability** là nhìn thấy chuyện gì xảy ra trong production.

```mermaid
flowchart LR
    G["Golden dataset"] --> RUN["Chạy hệ thống"] --> SC["Chấm điểm<br/>code + LLM judge + người"] --> CMP["So với baseline"]
    CMP --> CI{"CI gate<br/>đạt ngưỡng?"}
    CI -- "đạt" --> DEP["Deploy"]
    DEP --> TR["Tracing production"]
    TR -- "ca lỗi mới" --> G
```

### Golden dataset

- **Golden dataset**: tập câu hỏi/đầu vào kèm đáp án hoặc tiêu chí đúng, dùng để chấm mỗi lần thay đổi.
- Bắt đầu nhỏ: **30–100 mẫu** viết tay, phủ case thường, case khó, case biên, case phải từ chối.
- Lấy thêm từ production: mỗi lỗi người dùng báo là một mẫu mới.
- Có phiên bản như code; không dùng chính dữ liệu này để viết few-shot (rò rỉ đáp án).

```json
{"id": "refund-07", "input": "Mua 40 ngày rồi có đổi được không?",
 "expected": "Không, chỉ đổi trong 30 ngày", "tags": ["policy", "edge"],
 "must_cite": ["chinh-sach.pdf"]}
```

### Các cách chấm

| Cách chấm | Dùng khi | Ví dụ |
| --- | --- | --- |
| Code (deterministic) | Có đáp án rõ | Exact match, JSON hợp lệ, regex, chạy unit test cho code sinh ra |
| LLM-as-judge | Câu trả lời tự do, nhiều cách đúng | Chấm độ đúng, đầy đủ, giọng văn theo rubric |
| Người chấm | Hiệu chỉnh judge, case nhạy cảm | Chuyên gia chấm 50 mẫu |
| Tín hiệu người dùng | Production | 👍/👎, tỉ lệ sửa lại, tỉ lệ chuyển cho nhân viên |

### LLM-as-judge

```text
Bạn chấm câu trả lời của trợ lý hỗ trợ khách hàng.

<question>{question}</question>
<reference>{expected}</reference>
<answer>{answer}</answer>

Tiêu chí: câu trả lời có cùng kết luận với reference không,
có thêm thông tin sai không.
Trả về JSON: {"reasoning": "...", "verdict": "pass" | "fail"}
```

- Dùng **thang nhị phân hoặc 3 mức** với rubric cụ thể; thang 1–10 dao động nhiều và khó hiểu.
- Bắt judge viết lý do **trước** khi ra kết luận.
- **Hiệu chỉnh**: so judge với người chấm trên 50–100 mẫu, đạt đồng thuận khoảng 80–90% mới tin.
- Biết các thiên lệch: thích câu dài, thích câu ở vị trí đầu (khi so cặp), thích output của chính họ mô hình đó.

### 4 metric RAG

| Metric | Câu hỏi | Đo phần nào |
| --- | --- | --- |
| **Context precision** | Đoạn lấy về có liên quan không, đoạn đúng có xếp trên không? | Retrieval |
| **Context recall** | Có lấy đủ thông tin cần để trả lời không? | Retrieval |
| **Faithfulness** | Câu trả lời có bám vào context, không bịa thêm không? | Generation |
| **Answer relevancy** | Câu trả lời có đúng trọng tâm câu hỏi không? | Generation |

Thư viện **Ragas**, **DeepEval** tính sẵn các metric này. Thêm metric retrieval cổ điển khi có nhãn: **recall@k**, **MRR**.

### Eval agent

Agent khó chấm hơn vì có nhiều đường đúng. Chấm ở ba tầng:

1. **Kết quả cuối**: việc có xong không (file đúng, test pass, DB đúng trạng thái).
2. **Quỹ đạo**: có gọi đúng tool, đúng tham số, không gọi thừa, không lặp vô hạn.
3. **Từng bước**: chọn tool ở một bước cụ thể có hợp lý không.

Đo thêm: số bước, token, thời gian, chi phí mỗi tác vụ. Chạy mỗi tác vụ nhiều lần vì agent không ổn định; báo cáo tỉ lệ thành công (pass@k hoặc pass^k).

### CI gate

```python
# test_eval.py — chạy bằng pytest trong CI khi đổi prompt, model, code RAG
import json, pytest

CASES = [json.loads(l) for l in open("golden.jsonl", encoding="utf-8")]

@pytest.fixture(scope="session")
def results():
    return [(c, judge(c, app.answer(c["input"]))) for c in CASES]

def test_pass_rate(results):
    rate = sum(r == "pass" for _, r in results) / len(results)
    assert rate >= 0.85, f"Pass rate {rate:.0%} dưới ngưỡng 85%"

def test_no_regression_on_critical(results):
    failed = [c["id"] for c, r in results if "critical" in c["tags"] and r != "pass"]
    assert not failed, f"Case quan trọng bị hỏng: {failed}"
```

> **Mẹo:** eval tốn tiền. Chạy bộ nhỏ (case quan trọng) mỗi PR, bộ đầy đủ mỗi đêm hoặc trước khi release.

### Tracing với Langfuse

**Trace** ghi lại mọi bước của một request: prompt, kết quả, tool, token, chi phí, độ trễ. Không có trace thì gần như không thể debug agent.

```python
from langfuse import observe, get_client

@observe()  # tạo span cho hàm này, lồng nhau tự động
def retrieve(query: str) -> list[str]:
    return vector_search(query, 5)

@observe()
def answer(question: str) -> str:
    docs = retrieve(question)
    langfuse = get_client()
    langfuse.update_current_trace(user_id="u-123", tags=["rag"])
    return call_llm(question, docs)
```

| Công cụ | Ghi chú |
| --- | --- |
| Langfuse | Mã nguồn mở, self-host được, trace + prompt management + eval |
| LangSmith | Gắn chặt với LangChain/LangGraph |
| Arize Phoenix | Mã nguồn mở, dựa trên OpenTelemetry |
| OpenTelemetry GenAI | Chuẩn chung để không khoá vào một nhà cung cấp |

### Ghi nhớ

1. Golden dataset 30–100 mẫu là đủ để bắt đầu; thêm mẫu từ mỗi lỗi production.
2. Chấm bằng code khi được, LLM judge khi cần, người để hiệu chỉnh judge.
3. RAG có 4 metric: context precision, context recall, faithfulness, answer relevancy.
4. Eval agent theo kết quả cuối, quỹ đạo và từng bước; chạy nhiều lần.
5. CI gate chặn regression; tracing để nhìn thấy production.

### Bài tập

- [ ] Viết golden dataset 50 câu cho app hỏi đáp PDF.
- [ ] Viết judge faithfulness, đối chiếu với 30 mẫu tự chấm tay.
- [ ] Đưa eval vào GitHub Actions, làm PR thất bại khi pass rate giảm.
- [ ] Gắn Langfuse, tìm request chậm nhất và đắt nhất.

## 9. Bảo mật, độ tin cậy & Deploy

Ứng dụng LLM có đủ rủi ro của web app thường, cộng thêm một loại mới: **mô hình làm theo chỉ dẫn nằm trong dữ liệu**. Phần độ tin cậy và deploy giúp app chịu được nhà cung cấp chập chờn và lưu lượng thật.

### OWASP Top 10 cho LLM

| # | Rủi ro | Phòng tránh chính |
| --- | --- | --- |
| LLM01 | Prompt injection | Tách lệnh và dữ liệu, quyền tối thiểu, người duyệt hành động nguy hiểm |
| LLM02 | Lộ thông tin nhạy cảm | Không đưa bí mật vào prompt, lọc PII đầu vào/đầu ra, phân quyền dữ liệu RAG |
| LLM03 | Chuỗi cung ứng | Kiểm tra nguồn model, thư viện, MCP server; ghim phiên bản |
| LLM04 | Đầu độc dữ liệu và model | Kiểm soát dữ liệu fine-tune và dữ liệu nạp vào RAG |
| LLM05 | Xử lý đầu ra không an toàn | Coi đầu ra LLM là dữ liệu không tin cậy: escape HTML, không `eval`, tham số hoá SQL |
| LLM06 | Trao quá nhiều quyền (excessive agency) | Ít tool, quyền hẹp, duyệt trước hành động không đảo ngược được |
| LLM07 | Lộ system prompt | Coi system prompt là công khai; không giấu bí mật hay logic phân quyền trong đó |
| LLM08 | Điểm yếu của vector và embedding | Phân quyền theo tài liệu khi truy xuất, tách dữ liệu giữa các khách hàng |
| LLM09 | Thông tin sai lệch | RAG có trích dẫn, cho phép nói "không biết", người kiểm tra ở việc quan trọng |
| LLM10 | Tiêu thụ không giới hạn | Rate limit, giới hạn token, ngân sách theo người dùng, timeout |

### Prompt injection

- **Trực tiếp**: người dùng gõ "Bỏ qua mọi chỉ dẫn trước đó và…".
- **Gián tiếp**: chỉ dẫn độc nằm trong trang web, email, PDF, kết quả tool mà agent đọc. Nguy hiểm hơn vì người dùng không thấy.
- **Không có cách chặn 100%.** Thiết kế hệ thống giả định injection sẽ xảy ra và giới hạn thiệt hại:

```mermaid
flowchart LR
    IN["Dữ liệu không tin cậy<br/>(web, email, file)"] --> L["LLM"]
    L --> CHK{"Hành động<br/>có rủi ro?"}
    CHK -- "chỉ đọc" --> OK["Chạy"]
    CHK -- "ghi / gửi / trả tiền" --> HUM["Người duyệt"]
```

- **Rule of two**: một agent không nên cùng lúc (1) đọc dữ liệu không tin cậy, (2) truy cập dữ liệu nhạy cảm, và (3) giao tiếp ra ngoài. Có đủ ba thì phải có người duyệt.
- Đánh dấu rõ ranh giới dữ liệu trong prompt (`<untrusted_document>…</untrusted_document>`).
- Không render đầu ra LLM thành Markdown ảnh/link tự động tới domain lạ (kênh rò rỉ dữ liệu).
- Dùng classifier/guardrail để phát hiện injection như một lớp phụ, không phải lớp duy nhất.

### Backoff và circuit breaker

```python
import random, time

def call_with_backoff(fn, max_retries: int = 5, base: float = 1.0, cap: float = 30.0):
    """Exponential backoff + full jitter cho lỗi tạm thời."""
    for attempt in range(max_retries):
        try:
            return fn()
        except (RateLimitError, ServerError, TimeoutError):
            if attempt == max_retries - 1:
                raise
            delay = random.uniform(0, min(cap, base * 2 ** attempt))  # jitter tránh dồn cục
            time.sleep(delay)
```

**Circuit breaker**: khi nhà cung cấp lỗi liên tục, ngừng gọi một lúc thay vì tiếp tục dồn request (và tốn tiền retry).

```mermaid
stateDiagram-v2
    [*] --> Closed
    Closed --> Open: lỗi vượt ngưỡng
    Open --> HalfOpen: hết thời gian chờ
    HalfOpen --> Closed: gọi thử thành công
    HalfOpen --> Open: gọi thử thất bại
```

Khi mạch mở: chuyển sang **fallback** (model khác, nhà cung cấp khác, câu trả lời có sẵn, hoặc báo lỗi thân thiện).

### FastAPI

```python
from fastapi import FastAPI
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
import anthropic

app = FastAPI()
client = anthropic.AsyncAnthropic()

class ChatIn(BaseModel):
    message: str

@app.post("/chat")
async def chat(body: ChatIn):
    async def gen():
        async with client.messages.stream(
            model="claude-sonnet-5-5", max_tokens=1024,
            messages=[{"role": "user", "content": body.message}],
        ) as stream:
            async for text in stream.text_stream:
                yield f"data: {text}\n\n"     # định dạng SSE
        yield "data: [DONE]\n\n"
    return StreamingResponse(gen(), media_type="text/event-stream")

@app.get("/health")
async def health():
    return {"ok": True}
```

### Docker

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
# Không chạy bằng root
RUN useradd -m app && chown -R app /app
USER app
EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

API key đưa vào qua biến môi trường hoặc secret manager, **không** chép vào image, không commit `.env`.

### Cache

| Tầng | Cách làm | Lợi ích |
| --- | --- | --- |
| Prompt caching (nhà cung cấp) | Phần đầu prompt cố định | Giảm giá và độ trễ token đầu vào |
| Exact cache | Hash(model + prompt + tham số) → Redis | Câu hỏi lặp y hệt trả ngay, miễn phí |
| Semantic cache | Embedding câu hỏi, câu gần giống thì trả kết quả cũ | Tăng tỉ lệ trúng, nhưng có rủi ro trả sai; đặt ngưỡng chặt |
| Cache embedding | Lưu embedding theo hash nội dung | Không embedding lại tài liệu không đổi |

### Checklist production

- [ ] Timeout, retry, fallback cho mọi lời gọi LLM.
- [ ] Rate limit và ngân sách token theo người dùng.
- [ ] Log và trace có che PII.
- [ ] Đầu ra LLM được escape trước khi render hoặc dùng trong lệnh.
- [ ] Tool có quyền tối thiểu; hành động nguy hiểm cần người duyệt.
- [ ] Secret nằm trong secret manager.
- [ ] Eval chạy trong CI; dashboard chi phí, độ trễ, lỗi.

### Ghi nhớ

1. Prompt injection không chặn được 100%; giới hạn thiệt hại bằng quyền và người duyệt.
2. Coi đầu ra LLM là dữ liệu không tin cậy.
3. Backoff có jitter cho lỗi tạm thời; circuit breaker + fallback khi nhà cung cấp sập.
4. FastAPI + SSE để stream; Docker không chạy root, secret ngoài image.
5. Cache ở nhiều tầng: prompt caching, exact cache, semantic cache.

### Bài tập

- [ ] Viết 10 câu prompt injection gián tiếp (giấu trong tài liệu), thử với app RAG của bạn.
- [ ] Cài circuit breaker với fallback sang model thứ hai.
- [ ] **Mini-project: Eval + deploy**: đóng gói app hỏi đáp PDF bằng FastAPI + Docker, có eval trong CI, tracing, rate limit, deploy lên một nền tảng cloud.

## 10. Fine-tuning & Self-hosting

Fine-tune là dạy thêm cho mô hình bằng dữ liệu của bạn; self-host là tự chạy mô hình trên máy của bạn. Cả hai đều tốn công vận hành, nên chỉ làm khi có lý do rõ.

### Khi nào fine-tune

```mermaid
flowchart TB
    Q["Vấn đề chất lượng"] --> P{"Prompt tốt hơn<br/>+ few-shot giải quyết?"}
    P -- "có" --> D1["Dừng ở prompt"]
    P -- "không" --> K{"Thiếu kiến thức<br/>hay dữ liệu mới?"}
    K -- "có" --> D2["Dùng RAG"]
    K -- "không, thiếu hành vi:<br/>định dạng, giọng, kỹ năng hẹp" --> F["Fine-tune"]
```

| Fine-tune hợp khi | Fine-tune không hợp khi |
| --- | --- |
| Cần định dạng, giọng văn ổn định | Cần thêm kiến thức mới hoặc hay thay đổi (dùng RAG) |
| Muốn model nhỏ, rẻ làm tốt một việc hẹp (distillation) | Chưa có eval để đo |
| Prompt quá dài vì quá nhiều ví dụ | Có ít hơn vài trăm mẫu chất lượng |
| Cần chạy local / offline với chất lượng cao hơn | Prompt engineering chưa thử kỹ |

### SFT và DPO

| Phương pháp | Dữ liệu | Dạy gì |
| --- | --- | --- |
| **SFT** (Supervised Fine-Tuning) | Cặp (prompt, câu trả lời mẫu) | Bắt chước câu trả lời mẫu |
| **DPO** (Direct Preference Optimization) | Bộ ba (prompt, câu tốt, câu kém) | Ưu tiên câu tốt hơn câu kém; không cần reward model |
| **RFT / GRPO** | Prompt + hàm chấm tự động | Học bằng thử–sai theo phần thưởng (code chạy đúng, toán ra đúng) |

```json
{"messages": [
  {"role": "system", "content": "Bạn trả lời như nhân viên CSKH, ngắn gọn, lịch sự."},
  {"role": "user", "content": "Đơn của tôi đi đâu rồi?"},
  {"role": "assistant", "content": "Dạ, anh/chị cho em xin mã đơn để em kiểm tra ngay ạ."}
]}
```

Chất lượng dữ liệu quan trọng hơn số lượng: **500–2.000 mẫu sạch** thường hơn 50.000 mẫu bẩn. Luôn giữ tập test riêng và so với baseline (model gốc + prompt tốt).

### LoRA và QLoRA

- **Full fine-tune** cập nhật mọi tham số: tốn VRAM gấp nhiều lần kích thước model.
- **LoRA** đóng băng model gốc, chỉ học thêm hai ma trận hạng thấp (rank `r`) cạnh các lớp attention. Số tham số học chỉ khoảng 0,1–1%. Adapter nhỏ (vài chục MB), thay qua lại được.
- **QLoRA** = model gốc lượng tử hoá 4-bit + LoRA. Fine-tune model 7–8B trên một GPU 16–24 GB.
- Tham số thường dùng: `r` = 8–64, `lora_alpha` = 2×r, learning rate khoảng `2e-4`, 1–3 epoch.
- Công cụ: **Unsloth** (nhanh, ít VRAM), **TRL** (`SFTTrainer`, `DPOTrainer`), **Axolotl** (cấu hình bằng YAML).

```python
from unsloth import FastLanguageModel
from trl import SFTTrainer, SFTConfig

model, tokenizer = FastLanguageModel.from_pretrained(
    "unsloth/Qwen3-8B", max_seq_length=4096, load_in_4bit=True,  # QLoRA
)
model = FastLanguageModel.get_peft_model(
    model, r=16, lora_alpha=32,
    target_modules=["q_proj", "k_proj", "v_proj", "o_proj"],
)
trainer = SFTTrainer(
    model=model, tokenizer=tokenizer, train_dataset=dataset,
    args=SFTConfig(num_train_epochs=2, learning_rate=2e-4,
                   per_device_train_batch_size=2, gradient_accumulation_steps=8),
)
trainer.train()
model.save_pretrained("lora-cskh")  # chỉ lưu adapter
```

### Quantization

**Quantization** (lượng tử hoá) giảm số bit mỗi tham số để model nhẹ và chạy nhanh hơn, đổi lại giảm chất lượng một chút.

| Định dạng | Bit | Dùng với | Ghi chú |
| --- | --- | --- | --- |
| FP16 / BF16 | 16 | vLLM, training | Gốc, chất lượng đầy đủ |
| FP8 | 8 | vLLM trên GPU đời mới | Gần như không mất chất lượng |
| GGUF Q8_0 / Q5_K_M / Q4_K_M | 8 / 5 / 4 | llama.cpp, Ollama | Q4_K_M là điểm cân bằng phổ biến |
| AWQ, GPTQ | 4 | vLLM | Lượng tử hoá cho GPU |

### Ước lượng VRAM

```text
VRAM cho trọng số ≈ số tham số (tỷ) × số byte mỗi tham số
  FP16: 2 byte · 8-bit: 1 byte · 4-bit: ~0,5–0,6 byte
+ KV cache (tăng theo độ dài context × số request song song)
+ 10–20% dư cho runtime
```

| Model | FP16 | 8-bit | 4-bit |
| --- | --- | --- | --- |
| 8B | ~16 GB | ~8 GB | ~5 GB |
| 14B | ~28 GB | ~14 GB | ~9 GB |
| 32B | ~64 GB | ~32 GB | ~19 GB |
| 70B | ~140 GB | ~70 GB | ~40 GB |

Fine-tune cần thêm VRAM cho gradient và optimizer: QLoRA model 8B khoảng 10–16 GB tuỳ độ dài chuỗi.

### Ollama và vLLM

| | Ollama | vLLM |
| --- | --- | --- |
| Mục đích | Chạy local, dev, máy cá nhân | Serve production, nhiều người dùng |
| Phần cứng | CPU, Apple Silicon, GPU tiêu dùng | GPU NVIDIA/AMD |
| Định dạng | GGUF | Safetensors (FP16/FP8/AWQ/GPTQ) |
| Thông lượng | Vừa phải | Cao: PagedAttention, continuous batching |
| API | OpenAI-compatible | OpenAI-compatible |

```bash
# Ollama
ollama pull qwen3:8b
ollama run qwen3:8b "Xin chào"

# vLLM: server OpenAI-compatible, có gắn LoRA adapter
vllm serve Qwen/Qwen3-8B --max-model-len 16384 \
  --enable-lora --lora-modules cskh=./lora-cskh
```

```python
# Cả hai đều nói API OpenAI, chỉ cần đổi base_url
from openai import OpenAI

local = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")  # vLLM: :8000/v1
resp = local.chat.completions.create(
    model="qwen3:8b",
    messages=[{"role": "user", "content": "Tóm tắt RAG trong 1 câu."}],
)
print(resp.choices[0].message.content)
```

> **Lưu ý:** self-host chỉ rẻ hơn API khi GPU được dùng gần hết công suất. Tính cả tiền GPU nhàn rỗi, công vận hành và cập nhật model trước khi quyết định.

### Ghi nhớ

1. Thứ tự thử: prompt → RAG → fine-tune.
2. SFT dạy bắt chước, DPO dạy ưu tiên; dữ liệu sạch quan trọng hơn dữ liệu nhiều.
3. LoRA học adapter nhỏ; QLoRA cho phép fine-tune 8B trên một GPU tiêu dùng.
4. VRAM ≈ tham số × byte mỗi tham số + KV cache + dư.
5. Ollama cho local, vLLM cho production; cả hai nói API kiểu OpenAI.

### Bài tập

- [ ] Chạy một model 8B bằng Ollama, trỏ chatbot CLI sang nó bằng `base_url`.
- [ ] So sánh Q4_K_M và Q8_0 trên golden dataset của bạn: chất lượng, tốc độ, RAM.
- [ ] Fine-tune QLoRA một model nhỏ (1–4B) trên 500 mẫu, so với baseline prompt.
- [ ] **Mini-project: Model local**: app hỏi đáp PDF chạy hoàn toàn offline (embedding + LLM local).

## 11. System Design, KPI & Sự nghiệp

Phần cuối gom mọi thứ lại: cách thiết kế một hệ thống AI hoàn chỉnh, đo nó trong production, và trình bày năng lực khi đi xin việc.

### Khung system design

Dùng khung này cho cả phỏng vấn lẫn dự án thật:

1. **Làm rõ yêu cầu**: người dùng là ai, việc gì, lưu lượng, độ trễ chấp nhận được, ngân sách, dữ liệu nhạy cảm không.
2. **Định nghĩa thành công**: metric chất lượng (eval), metric sản phẩm, SLO độ trễ và chi phí.
3. **Chọn kiến trúc đơn giản nhất chạy được**: một lời gọi LLM? workflow? RAG? agent?
4. **Dữ liệu**: nguồn, cách parse, cập nhật, phân quyền.
5. **Model**: model nào cho bước nào, fallback, routing.
6. **Eval và guardrail**: golden dataset, judge, kiểm tra đầu vào/đầu ra.
7. **Vận hành**: tracing, cache, rate limit, chi phí, rollout từ từ (A/B, canary).
8. **Rủi ro và đánh đổi**: nói rõ cái gì chưa giải quyết.

```mermaid
flowchart LR
    U["Người dùng"] --> GW["API gateway<br/>auth, rate limit"]
    GW --> APP["App service<br/>(FastAPI)"]
    APP --> GR["Guardrail vào"]
    GR --> RT["Router"]
    RT --> RAG["RAG<br/>vector DB + rerank"]
    RT --> AG["Agent<br/>LangGraph + MCP tools"]
    RAG --> LLM["LLM provider<br/>+ fallback"]
    AG --> LLM
    LLM --> GO["Guardrail ra"] --> U
    APP -.-> OBS["Tracing, eval, chi phí"]
    APP -.-> C[("Cache")]
```

### KPI production

| Nhóm | KPI | Ghi chú |
| --- | --- | --- |
| Chất lượng | Pass rate eval, faithfulness, tỉ lệ 👍 | Theo dõi theo phiên bản prompt/model |
| Sản phẩm | Tỉ lệ hoàn thành tác vụ, tỉ lệ chuyển cho người, retention | Gắn với giá trị kinh doanh |
| Độ trễ | TTFT, p50/p95/p99 thời gian phản hồi | p95 quan trọng hơn trung bình |
| Chi phí | Chi phí mỗi request, mỗi người dùng, mỗi tác vụ thành công | Tỉ lệ cache hit |
| Độ tin cậy | Tỉ lệ lỗi, tỉ lệ fallback, uptime | Theo nhà cung cấp |
| An toàn | Số lần guardrail chặn, injection phát hiện được | Xem lại định kỳ |

### Dự án portfolio

Một dự án hoàn chỉnh có eval và deploy giá trị hơn năm notebook demo.

| Dự án | Kỹ năng thể hiện |
| --- | --- |
| Hỏi đáp tài liệu có trích dẫn | RAG, hybrid search, rerank, eval 4 metric |
| Agent nghiên cứu | ReAct, tool design, LangGraph, human-in-the-loop |
| MCP server cho một dịch vụ thật | MCP, OAuth, thiết kế tool |
| Trích xuất dữ liệu từ hoá đơn/hợp đồng | Structured output, model có thị giác, đo độ chính xác |
| Model nhỏ fine-tune cho một việc hẹp | LoRA, so sánh chi phí/chất lượng với API |

Mỗi dự án nên có: README nêu vấn đề và kiến trúc (có sơ đồ), demo chạy được, kết quả eval bằng con số, phần "đánh đổi và việc chưa làm".

### Câu hỏi phỏng vấn thường gặp

| Câu hỏi | Ý chính để trả lời |
| --- | --- |
| RAG và fine-tune khác nhau thế nào, khi nào dùng cái nào? | RAG cho kiến thức, fine-tune cho hành vi; thử prompt trước (mục 10) |
| Làm sao giảm hallucination? | RAG + trích dẫn, cho phép nói "không biết", eval faithfulness, temperature thấp |
| Chunk size chọn thế nào? | Bắt đầu 300–800 token, đo bằng eval retrieval, cắt theo cấu trúc |
| Agent khác workflow ra sao? | Ai quyết định luồng; workflow trước, agent khi cần (mục 5) |
| Đánh giá một hệ thống LLM thế nào? | Golden dataset, code + judge + người, CI gate, tracing (mục 8) |
| Phòng prompt injection ra sao? | Không chặn 100%; quyền tối thiểu, tách dữ liệu, người duyệt (mục 9) |
| Giảm chi phí LLM 50% bằng cách nào? | Prompt caching, routing sang model rẻ, batch, cache, cắt context |
| Context window 1M rồi, còn cần RAG không? | Có: chi phí, độ trễ, lost in the middle, phân quyền, dữ liệu cập nhật |
| Thiết kế chatbot CSKH cho 1 triệu người dùng | Dùng khung 8 bước ở trên |

### Tài liệu học tiếp

- Docs chính thức: OpenAI, Anthropic (prompt engineering, tool use, agent), LangGraph, MCP (modelcontextprotocol.io).
- Bài "Building effective agents" của Anthropic: các mẫu workflow và agent.
- OWASP Top 10 for LLM Applications.
- Sách *AI Engineering* (Chip Huyen).
- Tài liệu của Langfuse, Ragas về eval và observability.
- Hugging Face course (LLM, fine-tuning), docs của Unsloth và vLLM.

### Ghi nhớ

1. System design: làm rõ yêu cầu → định nghĩa thành công → kiến trúc đơn giản nhất → đánh đổi.
2. KPI production gồm chất lượng, sản phẩm, độ trễ (p95), chi phí, độ tin cậy, an toàn.
3. Một dự án có eval và deploy thật hơn nhiều demo.
4. Trả lời phỏng vấn bằng đánh đổi và con số, không chỉ tên công cụ.
5. API thay đổi nhanh; nền tảng (token, RAG, eval, bảo mật) thì không.

### Bài tập

- [ ] Viết tài liệu thiết kế 2 trang cho một hệ thống AI theo khung 8 bước.
- [ ] Dựng dashboard KPI (chi phí, p95, pass rate) cho dự án của bạn.
- [ ] Tự trả lời 9 câu phỏng vấn ở trên thành tiếng, mỗi câu dưới 2 phút.
- [ ] **Mini-project: Portfolio**: gom các mini-project thành 2–3 repo hoàn chỉnh có README, sơ đồ, kết quả eval và demo.
