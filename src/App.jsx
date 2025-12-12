import { useQuery } from "@tanstack/react-query";
import axios from "axios";

function App() {
  const JSON_API = "https://jsonplaceholder.typicode.com";

  const getTodos = async () => {
    const { data } = await axios(`${JSON_API}/todos`);
    return data;
  };

  const { data, isLoading, isError } = useQuery({
    queryKey: ["responseTodos"],
    queryFn: getTodos,
  });

  // if(isError){
  //   return <div>Ошибки</div>
  // }

  // if(isLoading){
  //   return <div>Загрузка...............</div>
  // }


  return (
    <div>
      {data?.map((todo) => {
        return <h2 key={todo.id}>{todo.title}</h2>;
      })}
    </div>
  );
}

export default App;