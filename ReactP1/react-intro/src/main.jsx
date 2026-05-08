import ReactDOM from "react-dom/client";
import App from "./App";

// renders the app page as the root and loads it
// defines a React component with the name App
// renders its content into the div, defined in index.html, having id val root
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
