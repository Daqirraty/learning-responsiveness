
// function App() {

//   return (
//     <>
//   <div className="flex flex-col justify-center gap-5">
//         <h1>Language Page</h1>
//         <p>
//           This is the language page where you can change the language of the
//           application.
//         </p>
//         <h2>Hello</h2>

//         {/* <div className="space-x-10">
//           <button onClick={() => setLanguage("en")}>English</button>
//           <button onClick={() => setLanguage("in")}>India</button> 
//         </div> */}
//       </div>

//       <div className="flex flex-col md:flex-row sm:flex-col justify-center mt-10">
//         <div className="w-[40rem] h-[10rem] border-2 border-red-500">Red</div>
//         <div className="w-[40rem] h-[10rem] border-2 border-green-500">Green</div>
//         <div className="w-[40rem] h-[10rem] border-2 border-blue-500">Blue</div>
//         <div className="w-[40rem] h-[10rem] border-2 border-yellow-500">Yellow</div>

//       </div>
//     </>
//   )
// }

// export default App



import { Route, Routes } from 'react-router-dom'
import Mono from './page/mono'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Mono />} />
        {/* <Route path="/craft" element={<Craft />} /> */}
      </Routes>
    </>
  )
}

export default App