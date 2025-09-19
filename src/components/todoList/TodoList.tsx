import React from "react";
import Header from "./Header";
import Function from "./Function";
import TaskList from "./TaskList";
import Footer from "./Footer";

export default function TodoList() {
  return (
    <div className="border w-[50%] rounded-lg border-gray-300 shadow-sm p-6">
      <Header />
      <Function />
      <TaskList />
      <Footer />
    </div>
  );
}
