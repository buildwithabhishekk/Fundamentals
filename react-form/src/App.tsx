import "./App.css";
import { useForm } from "react-hook-form";

function App() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm();

  // const delay = (d: number) => {
  //   return new Promise((resolve, _reject) => {
  //     setTimeout(() => {
  //       resolve();
  //     }, d * 1000);
  //   })
  // }

  const onSubmit = async (data: any) => {
    // await delay(2); // simulating network delay

    let r = await fetch("http://localhost:3000/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    console.log(r);
    let res = await r.text();
    console.log(data, res);

    // if (data.username === "shubham") {
    //   setError("myForm", { message: "Your form have incorrect combo." });
    // } else if (data.username === "rohan") {
    //   setError("myForm", { message: "You are blocked" });
    // }
  };

  return (
    <>
      <div className="container">
        {isSubmitting && <div> Loading... </div>}
        <form action="" onSubmit={handleSubmit(onSubmit)}>
          <input
            {...register("username", {
              required: true,
              minLength: { value: 3, message: "Min length is 3" },
              maxLength: { value: 8, message: "Max length is 8" },
            })}
            type="text"
            placeholder="Enter username"
          />
          {errors.username && (
            <span className="error">{errors.username.message}</span>
          )}
          <br />
          <input
            {...register("password", {
              required: true,
              minLength: { value: 3, message: "Min length is 3" },
              maxLength: { value: 8, message: "Max length is 8" },
            })}
            type="password"
            placeholder="Enter password"
          />
          {errors.password && (
            <span className="error">{errors.password.message}</span>
          )}
          <br />
          <input disabled={isSubmitting} type="submit" value="submit" />
          <br />
          {errors.myForm && (
            <span className="error">{errors.myForm.message}</span>
          )}
        </form>
      </div>
    </>
  );
}

export default App;
