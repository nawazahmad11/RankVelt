


import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";


if (import.meta.env.DEV) {
    // Sirf development mein load hota hai, production bundle mein blog content nahi jata
    Promise.all([
      import("./data/blogData"),
      import("./utils/validateBlogPosts"),
    ]).then(([{ blogPosts }, { validateBlogPosts }]) => {
      validateBlogPosts(blogPosts);
    });
  }
  
createRoot(document.getElementById("root")!).render(<App />);
