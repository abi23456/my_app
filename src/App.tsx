import React from "react";
import reviews from "./Review";

type FormState = {
  field1: string;
  field2: string;
  field3: string;
  field4: string;
};

const UserInput: React.FC = () => {
  const [form, setForm] = React.useState<FormState>({
    field1: "",
    field2: "",
    field3: "",
    field4: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const next = { ...form, [name]: value };
    setForm(next);
    console.log("Input changed:", next);
  };

  const handleClick = () => {
    const allFilled = Object.values(form).every((v) => v.trim() !== "");
    if (!allFilled) {
      console.log("Please fill all fields");
      return;
    }
    
    console.log("Submitted object:", form);
    console.log("Submitted JSON:", JSON.stringify(form, null, 2));
  };

  return (
    <div>
      <input name="field1" value={form.field1} onChange={handleChange} placeholder="Field 1" />
      <input name="field2" value={form.field2} onChange={handleChange} placeholder="Field 2" />
      <input name="field3" value={form.field3} onChange={handleChange} placeholder="Field 3" />
      <input name="field4" value={form.field4} onChange={handleChange} placeholder="Field 4" />
      <button type="button" onClick={handleClick}>
        Submit
      </button>
    </div>
  );
};


function App() {
  return (
    <>
      <UserInput />

      {reviews.map((rev) => {
        const created = new Date(rev.createdAt);
        const tags = Array.isArray(rev.tags) ? rev.tags : [];
        return (
          <div key={rev.id}>
            <p>ID: {rev.id}</p>
            <p>Product: {rev.productId}</p>
            <p>Rating: {rev.rating}</p>
            <p>Comment: {rev.comment}</p>
            <p>Tags: {tags.join(", ")}</p>
            <p>Status: {rev.status}</p>
            <p>Created At: {isNaN(created.getTime()) ? "Invalid date" : created.toLocaleString()}</p>
          </div>
        );
      })}
    </>
  );
}

export default App;