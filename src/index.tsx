import { createRoot } from "react-dom/client";
import Routing from "./Routing.tsx";
import React from "react";


import "./index.scss"

const container = document.getElementById("root");
const root = createRoot(container!);
root.render(<Routing />);