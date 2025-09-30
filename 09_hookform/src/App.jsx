
import './App.css'
import { useForm } from "react-hook-form";

function App() {
const { register, 
  handleSubmit, 
  watch,
   formState: { errors,isSubmitting} } = useForm();

   //this issubmitting flag is true when form is submitting
async function onSubmit(data) {
  {/* Simulating API call  */}
  await new Promise((resolve)=> setTimeout(resolve,5000));
  console.log("Submitting the form",data);
}
  
  return (
    <>
<form  onSubmit={handleSubmit(onSubmit)}>
  
  <div>
    <label>First name:</label>
    {/* required= true adds validation */}
    <input 
    className={errors.firstName  ? 'input-error'  : ""} 
    
    {...register("firstName",
    {required: true,
      minLength:{value:3, message:'Min len at least 3'},
      maxLength:20})}/>
      {errors.firstName && <p className='error-msg'>{errors.firstName.message}</p>}
    </div>
    <br/>
  <div>
    <label>Middle name:</label>
    <input  {...register("middleName")}/>
    </div>
    <br/>
  <div>
    <label>last name:</label>
    <input   {...register("lastName", { 
      pattern: {
        value: /^[A-Za-z]+$/i,
      message:"Last name is not as per the rules"
      }
      })}/>
      {errors.lastName && <p className='error-msg'>{errors.lastName.message}</p>}
    </div>
    <br/>
    {/* in order to disable further submit while one is proceeding */}
    <input type='submit' disabled={isSubmitting} 
    value={isSubmitting ? "Submitting":"Submit"}
    />
    </form>       
    </>
  )
}

export default App
