// import { useQuery } from '@tanstack/react-query';
// import { useMutation, useQueryClient } from '@tanstack/react-query';

// async function fetchUsers() {
//     const res = await fetch("https://jsonplaceholder.typicode.com/users");

//     if (!res.ok) {
//         throw new Error("Что-то пошло не так");
//     }

//     return res.json();
// }

// async function createUser(newUser) {
//     const res = await fetch("https://jsonplaceholder.typicode.com/users", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(newUser),
//     });

//     if (!res.ok) throw new Error("Что-то пошло не так");

//     return res.json();
// }

// export default function User() {

//     const { data, isLoading, error } = useQuery({
//         queryKey: ["users"],
//         queryFn: fetchUsers,
//     });

//     const queryClient = useQueryClient();

//     const mutation = useMutation({
//         mutationFn: createUser,

//         onSuccess: () => {
//             queryClient.invalidateQueries({ queryKey: ["users"] });
//         },
//     });

//     if (isLoading) return <p>Loading...</p>;
//     if (error) return <p>Error: {(error).message}</p>;

//     return (
//         <div>    
//         <button
//         onClick={() => mutation.mutate({ name: "John Doe" })}
//         disabled={mutation.isPending}
//       >
//         Create User
//       </button>

//       {mutation.isPending && <p>Loading...</p>}
//       {mutation.isError && (
//         <p>Error: {(mutation.error).message}</p>
//       )}
//       {mutation.isSuccess && <p>User created!</p>}
            
//          {data.map((user) => (
//         <p key={user.id}>{user.name}</p>
//         ))}</div>

        
//     )
// }
