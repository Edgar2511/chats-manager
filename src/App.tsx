import {
  Stats,
  Chats,
} from "./components";

function App() {
  return (
    <div className="w-full flex flex-col gap-12 p-10 mx-auto">
      <Stats />
      <Chats />
    </div>
  );
}

export default App;
