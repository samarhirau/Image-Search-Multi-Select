

const API = import.meta.env.VITE_API_URL;

export default function Login() {
  return (

    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100  p-4">
      <div 
        className="bg-white shadow-2xl rounded-3xl p-12 w-full max-w-sm transition-all duration-500 transform hover:scale-[1.01] border border-gray-200 "
      >
        
        {/* **3. Header with Accent** */}
        <div className="flex flex-col items-center mb-10">
          <div className="text-5xl text-indigo-500 mb-4 ">
            <span role="img" aria-label="bolt">⚡</span> 
          </div>
          <h1 className="text-3xl font-bold text-gray-900  tracking-tighter">
            Image Search
          </h1>
          <p className="text-md text-gray-500 mt-2">Sign in to your account</p>
        </div>

        <div className="flex flex-col space-y-4">
          <a 
            href={`${API}/auth/google`} 
            // Button style: White background, thin border, full-width, soft shadow
            className="flex items-center justify-center space-x-3 border border-gray-300  bg-white  text-gray-700  py-3 rounded-xl font-semibold shadow-md hover:shadow-lg hover:border-indigo-400 transition duration-200"
          >
            {/* Using a cleaner 'G' and bolder text */}
            <span className="text-xl font-mono text-blue-500">G</span> 
            <span>Continue with Google</span>
          </a>
          
          <a 
            href={`${API}/auth/github`} 
            className="flex items-center justify-center space-x-3 border border-gray-300  bg-white  text-gray-700  py-3 rounded-xl font-semibold shadow-md hover:shadow-lg hover:border-indigo-400 transition duration-200"
          >
            <span className="text-xl">
              <span role="img" aria-label="github">👾</span> 
            </span> 
            <span>Continue with GitHub</span>
          </a>
          
          <a 
            href={`${API}/auth/facebook`} 
            className="flex items-center justify-center space-x-3 border border-gray-300  bg-white  text-gray-700  py-3 rounded-xl font-semibold shadow-md hover:shadow-lg hover:border-indigo-400 transition duration-200"
          >
            <span className="text-xl text-blue-600">
              <span role="img" aria-label="facebook">📘</span> 
            </span> 
            <span>Continue with Facebook</span>
          </a>
        </div>
        
        <p className="text-xs text-gray-400  mt-8 text-center">
          By signing in, you agree to our <a href="#" className="text-indigo-500 hover:text-indigo-600  transition duration-150 font-medium">Terms</a>.
        </p>
      </div>
    </div>
  );
}