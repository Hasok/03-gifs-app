import { useState } from "react";

export const useCounter = (initialValue: number = 10) => {
  const [counter, setcounter] = useState(initialValue);
  const handleAdd = () => {
    setcounter(counter + 1);
  };

  const handleSubtract = () => {
    if (counter <= 0) return;

    setcounter((previousState) => previousState - 1);
  };

  const handleReset = () => {
    setcounter(initialValue);
  };

  return {
    //Values
    counter,
    //Methods
    handleAdd,
    handleSubtract,
    handleReset,
  };
};
