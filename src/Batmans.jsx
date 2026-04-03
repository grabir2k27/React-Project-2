import { useState } from "react"

 export default function Batmans () {
    const [runs, setRuns] = useState(0);
     const [sixs, setSixs] = useState(0);
    const handleSingle = () => {
         const updatedRuns = runs + 1;
         setRuns(updatedRuns);
     }

    //  const handleFours = () =>{
    //     const updatedRuns = runs + 4;
    //     setRuns(updatedRuns);
    // }

     const handlesixs = () => {
        const updatedRuns = runs + 6;
         const updatedSixs = sixs + 1;
         setSixs(updatedSixs);
        setRuns(updatedRuns);
    }

    return (
        <div>
            <h3>Player: Bangla Batmans</h3>
             <p><small>Six: {sixs}</small></p> 
            {
                runs > 50 && <p>Your Score: 50</p>
            }
            <h1>Score: {runs} </h1>
            <button onClick={handleSingle}>singles</button>
            {/* <button onClick={handleFours}>four</button> */}
            <button onClick={handlesixs}>six</button>
        </div>
    )

    
}