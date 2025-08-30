import React from "react";
import Navbar from "./components/Navbar";
import { Card, CardContent } from "./components/ui/Card";
import Task2Page from "./pages/Task2Page";
import { Button } from "./components/ui/Button";

function App() {
  return (
    <>
      <Navbar />
      <div style={{ padding: "2rem" }}>
        <Card>
          <CardContent>
            <h2>Welcome!</h2>
            <p>This is a card component styled via global.css</p>
            <Button variant="primary">Click Me</Button>
            <Button variant="secondary">Cancel</Button>
            <Task2Page/>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

export default App;
