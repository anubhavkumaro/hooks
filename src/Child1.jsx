import { useContext } from "react";
import { UserContext } from "./UserContext";

export default function Child1() {
  const user = useContext(UserContext);

  return <h1>Hello {user}</h1>;
}

