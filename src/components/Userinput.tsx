import React, { useEffect, useState } from "react";

type FormState = {
  productId: string;
  rating: number | "";
  comment: string;
  tags: string; // 
  createdAt: string;
};

export default function UserInput() {
  const [form, setForm] = useState<FormState>({
    productId: "",
    rating: "",
    comment: "",
    tags: "",
    createdAt: new Date().toISOString(),
  });


  useEffect(() => {
    console.log("Live form state:", form);
  }, [form]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((s) => ({ ...s, [key]: value }));
  }

  function handleGenerateCode() {
    const tagsArray = form.tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    const ratingValue = form.rating === "" ? 0 : Number(form.rating);
    const code = `const review = {
  id: "new-id",
  productId: "${form.productId}",
  rating: ${ratingValue},
  comment: ${JSON.stringify(form.comment)},
  tags: [${tagsArray.map((t) => `"${t}"`).join(", ")}],
  status: "pending",
  createdAt: new Date("${form.createdAt}")
};`;

    console.log("Generated code:\n", code);

    
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard
        .writeText(code)
        .then(() => console.log("Code copied to clipboard"))
        .catch(() => console.log("Could not copy to clipboard"));
    }
  }

  return (
    <div style={{ marginBottom: 16 }}>
      <h3>New Review (at least 4 fields required)</h3>
      <div>
        <label>
          Product ID:
          <input
            value={form.productId}
            onChange={(e) => update("productId", e.target.value)}
            placeholder="product-123"
          />
        </label>
      </div>
      <div>
        <label>
          Rating:
          <input
            type="number"
            value={form.rating === "" ? "" : String(form.rating)}
            onChange={(e) => update("rating", e.target.value === "" ? "" : Number(e.target.value))}
            min={0}
            max={5}
            placeholder="0-5"
          />
        </label>
      </div>
      <div>
        <label>
          Comment:
          <input
            value={form.comment}
            onChange={(e) => update("comment", e.target.value)}
            placeholder="Write a short comment"
          />
        </label>
      </div>
      <div>
        <label>
          Tags (comma separated):
          <input
            value={form.tags}
            onChange={(e) => update("tags", e.target.value)}
            placeholder="fast, durable"
          />
        </label>
      </div>
      <div>
        <label>
          Created At (ISO):
          <input
            value={form.createdAt}
            onChange={(e) => update("createdAt", e.target.value)}
            placeholder={new Date().toISOString()}
          />
        </label>
      </div>

      <div style={{ marginTop: 8 }}>
        <button
          onClick={() => {
         
            const filled = [
              form.productId.trim(),
              form.rating === "" ? "" : String(form.rating),
              form.comment.trim(),
              form.tags.trim(),
            ].filter(Boolean).length;
            if (filled < 4) {
              console.log("Please fill at least 4 fields (productId, rating, comment, tags).");
              return;
            }
            handleGenerateCode();
          }}
        >
          Generate Code (logs to console)
        </button>
      </div>
    </div>
  );
}