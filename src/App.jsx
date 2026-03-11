import { useState, useEffect } from "react";
import UserList from "./UserList";
import Header from "./Header";
import Article from "./Article";

export default function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  //0.ไม่มี dependency array - ทำงานทุกครั้งที่ component re-render
  useEffect(() => {
    console.log("Component re-rendered!");
  });

  // 1. ทำงานครั้งแรกเท่านั้น
  useEffect(() => {
    console.log("Component mounted!");
  }, []);

  // 2. ทำงานทุกครั้งที่ count เปลี่ยน
  useEffect(() => {
    console.log(`📊 Count เปลี่ยนเป็น: ${count}`);
  }, [count]);

  // 3. ทำงานเมื่อ message เปลี่ยน
  useEffect(() => {
    const timer = setTimeout(() => {
      console.log(`💬 Message: ${message}`);
    }, 2000);

    // Cleanup function
    return () => clearTimeout(timer);
  }, [message]);

  return (
    <div style={{ padding: "20px" }}>
      <UserList />
      <Header />
      <Article />
      <h1>🎯 useEffect Examples</h1>

      <div>
        <p>Count: {count}</p>
        <button onClick={() => setCount(count + 1)}>Increment</button>
      </div>

      <div style={{ marginTop: "20px" }}>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="พิมพ์ข้อความ"
        />
        <p>Message: {message}</p>
      </div>

      <p style={{ color: "#999", fontSize: "12px" }}>
        ดูที่ Console (F12) เพื่อเห็น logs
      </p>
    </div>
  );
}
