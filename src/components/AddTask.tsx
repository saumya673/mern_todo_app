import { useState } from "react";
import "./AddTask.css";

interface taskType {
  title: string;
  description: string;
}

const AddTask = () => {
  const [task, setTask] = useState<taskType>({ title: "", description: "" });

  async function handleAddTask() {
    try {
      const response = await fetch("http://localhost:3230/add-task", {
        method: "POST",
        body: JSON.stringify(task),
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Request failed");
      }
    } catch (error) {
      console.log("error", error);
    }
  }
  return (
    <div className="container">
      <h1>Add New Task</h1>
      <form onSubmit={handleAddTask}>
        <label htmlFor="">Title</label>
        <input
          type="text"
          name="title"
          placeholder="Enter Task Title"
          value={task.title}
          onChange={(e) =>
            setTask((prev) => ({ ...prev, title: e.target.value }))
          }
        />
        <label htmlFor="">Description</label>
        <textarea
          rows={4}
          name="description"
          placeholder="Enter Task Description"
          id=""
          value={task.description}
          onChange={(e) =>
            setTask((prev) => ({ ...prev, description: e.target.value }))
          }
        ></textarea>
        <button className="submit" type="submit">
          Add Task
        </button>
      </form>
    </div>
  );
};

export default AddTask;
