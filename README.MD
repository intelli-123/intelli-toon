
***

# What is TOON (Token-Oriented Object Notation)?

*A Fresh Take on Data Serialization*

***

## What is TOON?

**TOON** stands for **Token-Oriented Object Notation**. It’s a new serialization format designed specifically for **Large Language Models (LLMs)** to minimize token usage while maintaining data structure.

Instead of sending verbose JSON or YAML, TOON represents data in a more compact, token-efficient format.

**In short:**

*   Less redundancy
*   Smaller payload
*   Same meaning

This means **faster performance** and **lower costs** when interacting with LLM APIs.

***

## Why TOON Matters

Every extra character in structured data (quotes, commas, brackets, etc.) costs tokens — and therefore money — when sending to an LLM. TOON aims to reduce that waste.

The creators claim **30–60% fewer tokens compared to JSON** for structured datasets.

✅ Efficient for large, uniform datasets  
✅ Human-readable yet compact  
✅ Designed with LLMs and tokenization behavior in mind  
⚠️ Still a developing ecosystem — limited tooling support

***

## TOON Syntax and Examples

TOON’s syntax is simple and eliminates redundant characters while maintaining hierarchy through indentation and minimal delimiters.

### **Basic Object**

```json
{
  "name": "Alice",
  "age": 30
}
```

**TOON:**

    name: Alice
    age: 30

***

### **Array of Uniform Objects (Its Sweet Spot)**

```json
{
  "users": [
    { "id": 1, "name": "Alice", "role": "admin" },
    { "id": 2, "name": "Bob", "role": "user" }
  ]
}
```

**TOON:**

    users[2]{id,name,role}:
      1,Alice,admin
      2,Bob,user

**How to read this:**

*   `users[2]` = array length 2
*   `{id,name,role}` = defines field headers once
*   Subsequent rows contain values for those fields

***

### **Nested Objects and Arrays**

    items[1]:
      - users[2]{id,name}:
          1,Ada
          2,Bob
        status: active

***

### **Primitive Array Inline**

    tags[3]: admin,ops,dev

***

### **Delimiters and Rules**

*   Default delimiter: `,` (comma)
*   Can switch to `\t` (tab) or `|` (pipe) for efficiency
*   Strings are only quoted when necessary (spaces, delimiters, etc.)

***

## Where TOON Shines — and Where It Doesn’t

✅ **Ideal Scenarios**

*   Large arrays with uniform structure (like logs, records, reviews)
*   Feeding data into LLMs where token count matters
*   When you control both encoding and decoding (internal systems, not public APIs)

⚠️ **Not Ideal When**

*   Data is deeply nested or irregular (varying keys)
*   You rely on standard JSON tooling or third-party APIs
*   Model comprehension matters more than size (most LLMs have seen more JSON in training)

***



## Benchmark & Comparison

| Format | Token Count (favorable data) | Human Readability | Tooling Availability |
| ------ | ---------------------------- | ----------------- | -------------------- |
| JSON   | Baseline                     | High              | Excellent            |
| YAML   | Similar / slightly less      | Very high         | Good                 |
| TOON   | \~30–60% fewer tokens        | Moderate–high     | Growing              |

***

## Final Thoughts

TOON isn’t here to replace JSON yet — but it’s a clever step toward more efficient data exchange with LLMs.

For developers who regularly serialize structured data, especially in cost-sensitive environments, TOON can reduce payload size and API costs significantly.

In plugin or API development, treat TOON as an **optimization tool** rather than a full replacement. JSON remains universal, but TOON can shine in performance-critical or LLM-integrated workflows.

***

### References:

* [GitHub](https://github.com/toon-format/toon)
* [VS Code Extension ](https://marketplace.visualstudio.com/items?itemName=vishalraut.vscode-toon)

---
Here’s the **expanded README section** with **examples for “When NOT to Use TOON”**, based on the official TOON guidelines and practical scenarios:

***

## ⚠️ When NOT to Use TOON

While TOON is great for reducing token usage in uniform datasets, there are cases where it **does not provide benefits** and may even increase complexity or token count.

### **1. Deeply Nested or Irregular Data**

TOON works best with flat or uniform structures. If your data has multiple nested levels or inconsistent keys, TOON loses its efficiency.

**Example:**

```json
{
  "user": {
    "id": 1,
    "profile": {
      "name": "Alice",
      "preferences": {
        "theme": "dark",
        "notifications": {
          "email": true,
          "sms": false
        }
      }
    }
  }
}
```

✅ Use **JSON** here because TOON would require verbose indentation and lose its compactness.

***

### **2. When Using Third-Party APIs or Standard Tooling**

If your workflow depends on JSON-based validators, schemas, or external APIs, TOON adds unnecessary complexity since most tools expect JSON.

**Example:**

```javascript
// Sending data to a REST API
fetch("https://api.example.com/users", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(userData)
});
```

✅ Stick with **JSON** because APIs rarely support TOON.

***

### **3. When Model Comprehension Matters More Than Size**

LLMs are heavily trained on JSON. If clarity and compatibility are more important than token savings, JSON is safer.

**Example Prompt:**

    System: You are an AI assistant. Here is the user data:
    {
      "id": 1,
      "name": "Alice",
      "role": "admin"
    }

✅ JSON ensures the model interprets the structure correctly without confusion.

***

### **4. Small or Highly Variable Datasets**

For small datasets or those with many unique keys, TOON may not reduce tokens significantly.

**Example:**

```json
{
  "settings": {
    "theme": "dark",
    "language": "en",
    "timezone": "UTC"
  }
}
```

✅ JSON is fine here because the overhead of TOON conversion outweighs token savings.

***

## ✅ Summary

Use TOON **only when**:

*   You have **large, uniform arrays** (e.g., logs, analytics, records).
*   You control **both encoding and decoding**.
*   Token efficiency is critical for **LLM cost optimization**.

Avoid TOON when:

*   Data is **nested or irregular**.
*   You rely on **standard JSON tooling or APIs**.
*   **Model comprehension** is more important than size.
*   Dataset is **small or highly variable**.

***
