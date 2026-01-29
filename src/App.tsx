import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";
import { useForm } from "react-hook-form";
import { DevTool } from "@hookform/devtools";

interface FormData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

type ErrorField = {
  type: string;
  message: string;
};

function App() {
  const {
    register,
    handleSubmit,
    control,
    formState: {
      errors,
      isSubmitting,
      isSubmitSuccessful,
      isSubmitted,
      touchedFields,
      dirtyFields,
    },
    watch,
    reset,
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log(data);
    setTimeout(() => {
      reset();
    }, 2000);
  };

  return (
    <main className='mx-4 flex items-center justify-center my-10'>
      <DevTool control={control} />
      <section className='w-full grid grid-cols-1 md:grid-cols-2 gap-4'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4 md:col-span-2'>
          <div className='border border-gray-300 p-6 rounded-md'>
            <h2 className='text-xl font-bold mb-2'>Form Status</h2>
            <code className='text-sm'>
              <pre className='bg-gray-100 p-2 rounded-md'>
                <p>Is Submitting: {isSubmitting ? "Yes" : "No"}</p>
                <p>Is Submit Successful: {isSubmitSuccessful ? "Yes" : "No"}</p>
                <p>Is Submitted: {isSubmitted ? "Yes" : "No"}</p>
              </pre>
            </code>
          </div>
          <div className='border border-gray-300 p-6 rounded-md'>
            <div className='mb-2'>
              <h2 className='text-xl font-bold'>
                Have you touched the fields?
              </h2>
            </div>
            <code className='text-sm'>
              <pre className='bg-gray-100 p-2 rounded-md min-h-[60px]'>
                {Object.entries(touchedFields).map(([key, value]) => (
                  <p key={key}>
                    You touched {key}: {value && "Yes"}
                  </p>
                ))}
              </pre>
            </code>
          </div>
          <div className='border border-gray-300 p-6 rounded-md'>
            <div className='mb-2'>
              <h2 className='text-xl font-bold'>Have you filled the fields?</h2>
            </div>
            <code className='text-sm'>
              <pre className='bg-gray-100 p-2 rounded-md min-h-[60px]'>
                {Object.entries(dirtyFields).map(([key, value]) => (
                  <p key={key}>
                    You filled {key}: {value && "Yes"}
                  </p>
                ))}
              </pre>
            </code>
          </div>
        </div>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className='border border-gray-300 p-6 rounded-md'
        >
          <h1 className='text-2xl font-bold mb-2'>
            A Form to practice react-hook-form package
          </h1>
          <p className='text-muted-foreground text-sm'>
            Please fill in the form below to register
          </p>
          <div className='flex flex-col gap-4 mt-6'>
            <div className='flex flex-col gap-2'>
              <Label htmlFor='username'>Username</Label>
              <Input
                type='text'
                id='username'
                placeholder='Enter your username'
                {...register("username", {
                  required: "Name is required",
                  minLength: {
                    value: 3,
                    message: "Name must be at least 3 characters",
                  },
                  maxLength: {
                    value: 20,
                    message: "Name must not be more than 20 characters",
                  },
                  pattern: {
                    value: /^[A-Za-z]+$/,
                    message: "Name must contain only alphabets",
                  },
                })}
              />
              {errors.username && (
                <p className='text-red-500 text-xs'>
                  {errors.username.message}
                </p>
              )}
            </div>
            <div className='flex flex-col gap-2'>
              <Label htmlFor='email'>Email</Label>
              <Input
                type='email'
                id='email'
                placeholder='Enter your email'
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address",
                  },
                  validate: (value) => {
                    if (
                      value.endsWith("@yahoo.com") ||
                      value.endsWith("@hotmail.com") ||
                      value.endsWith("@aol.com") ||
                      value.endsWith("@outlook.com") ||
                      value.endsWith("@icloud.com") ||
                      value.endsWith("@mail.com") ||
                      value.endsWith("@yopmail.com")
                    ) {
                      return "Email from such domains are not allowed";
                    }
                    return true;
                  },
                })}
              />
              {errors.email && (
                <p className='text-red-500 text-xs'>{errors.email.message}</p>
              )}
            </div>
            <div className='flex flex-col gap-2'>
              <Label htmlFor='password'>Password</Label>
              <Input
                type='password'
                id='password'
                placeholder='Enter your password'
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                  validate: (value) => {
                    if (
                      value.includes("123456") ||
                      value.includes("abcdef") ||
                      value.includes("password") ||
                      value.includes("adminn")
                    ) {
                      return "Password should be strong enough so that it cannot be guessed easily";
                    }
                    return true;
                  },
                })}
              />
              {errors.password && (
                <p className='text-red-500 text-xs'>
                  {errors.password.message}
                </p>
              )}
            </div>
            <div className='flex flex-col gap-2'>
              <Label htmlFor='confirmPassword'>Confirm Password</Label>
              <Input
                type='password'
                id='confirmPassword'
                placeholder='Confirm your password'
                {...register("confirmPassword", {
                  required: "Confirm Password is required",
                  minLength: {
                    value: 6,
                    message: "Confirm Password must be at least 6 characters",
                  },
                  validate: (value) =>
                    value === watch("password") || "Passwords do not match",
                })}
              />
              {errors.confirmPassword && (
                <p className='text-red-500 text-xs'>
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>
            <Button
              type='submit'
              color={isSubmitSuccessful ? "success" : "danger"}
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Submitting..."
                : isSubmitted
                  ? isSubmitSuccessful
                    ? "Submit Successful"
                    : "Submit Failed"
                  : "Submit"}
            </Button>
          </div>
        </form>
        <div className='border border-gray-300 p-6 rounded-md flex flex-col gap-4'>
          <div>
            <h2 className='text-xl font-bold mb-2'>
              Preview of your form data
            </h2>
            <code className='text-sm'>
              <pre className='bg-gray-100 p-2 rounded-md'>
                {JSON.stringify(watch(), null, 2)}
              </pre>
            </code>
          </div>
          <div>
            <h2 className='text-xl font-bold mb-2'>Form errors</h2>
            <code className='text-sm'>
              <pre className='bg-gray-100 p-2 rounded-md flex flex-col gap-2 min-h-[150px]'>
                {Object.values(errors as ErrorField[]).map((error, index) => (
                  <div key={index}>
                    <p className='font-bold'>Error Type: {error.type}</p>
                    <p>
                      Error Message:{" "}
                      <span className='text-red-500'>{error.message}</span>
                    </p>
                  </div>
                ))}
              </pre>
            </code>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
