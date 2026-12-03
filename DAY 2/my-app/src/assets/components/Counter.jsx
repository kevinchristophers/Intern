import { useState, useEffect } from "react";
import { Button } from "./ui/button";
function counter() {
    useEffect(() => {
        console.log("Hi from useffect")
        const timer = setInterval(() => {
            console.log("HELLO Students")
        }, 2000)
        return () => {
            clearInterval(timer);
            console.log("Component unmounted and timer cleared")
        }
    }, [])

    return (
        <>
            <div className="bg-violet-300 dark:bg-gray-800 px-6 py-6 ring shadow-xl ring-gray-900/5">
                <h1>Timer Console</h1>
                <h1>Hi</h1>
            </div>
        </>
    );
}
export default counter;