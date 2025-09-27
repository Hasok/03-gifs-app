import { useEffect, useState, type KeyboardEvent } from "react";

interface Props {
  placeHolder?: string;
  buttonText?: string;
  onQuery: (query: string) => void;
}

export const SearchBar = ({
  placeHolder = "Buscar",
  buttonText = "Buscar",
  onQuery,
}: Props) => {
  const [query, setquery] = useState("");

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onQuery(query);
    }, 700);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [query, onQuery]);

  const handleSearch = () => {
    onQuery(query);
    //setquery("");
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder={placeHolder}
        value={query}
        onChange={(event) => setquery(event.target.value)}
        onKeyDown={handleKeyDown}
      ></input>
      <button onClick={handleSearch}> {buttonText}</button>
    </div>
  );
};
