import {
  useCallback,
  useId,
  useState,
  useRef,
  useContext,
  useMemo,
  useEffect,
} from "react";
import "./App.css";

function App() {
  const nameId = useId();
  const numberId = useId();
  const emailId = useId();
  const [contact, setContact] = useState([]);
  const [searchname, setSearchname] = useState("");
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [email, setEmail] = useState("");
  const [theme, setTheme] = useState("light")
  const nameRef = useRef(null);
  useEffect(() => {
    if (contact.length > 0) {
      alert("Contact Updated");
    }
  }, [contact]);
  const adddetails = useCallback(() => {
    if (
      !(
        name.trim() === "" ||
        number.trim() === "" ||
        number.length !== 10 ||
        email.trim() === ""
      )
    ) {
      setContact([
        ...contact,
        {
          contactname: name,
          contactnumber: number,
          contactemail: email,
        },
      ]);
    }
    setName("");
    setNumber("");
    setEmail("");
    
  }, [name, number, email, contact]);

  const FilteredContacts = useMemo(() => {
    console.log("Filtering Contacts...");

    return contact.filter((person) =>
      person.contactname.toLowerCase().includes(searchname.toLowerCase()),
    );
  }, [contact, searchname]);

  const Display = () => {
    return contact.map((obj, index) => {
      return (
        <div key={index}
        className="border-white border-2">
          <p>{obj.contactname}</p>
          <p>{obj.contactnumber}</p>
          <p>{obj.contactemail}</p>
          <button onClick={()=>{Deletebutton}}>Delete</button>
        </div>
      );
    });
  };
   const Deletebutton = useCallback((index) => {
    const newarray=[...contact]
        newarray.splice(index,1)
        setquotes(newarray)
    },
    [ contact],
  );

  const Displaysearches = () => {
    if ( FilteredContacts.length>0) {
     return(FilteredContacts.map((obj, index) => {
        return (
          <div className="border-white border-2">
            <p>{obj.contactname}</p>
            <p>{obj.contactnumber}</p>
            <p>{obj.contactemail}</p>
            <button onClick={()=>{Deletebutton}}>Delete</button>
          </div>
        );
      })
    )
    }
  };
  return (
    <>
     <div className={`min-h-screen p-5 ${
        theme === "light"
          ? "bg-gray-300 text-black"
          : "bg-gray-800 text-white"
      }`}>
       <form>
        <input
          type="text"
          value={searchname}
          onChange={(e) => {
            setSearchname(e.target.value);
          }}
          placeholder="    Search Contact"
          className="w-100 border-2 ml-150 mt-4 rounded-2xl pl-3"
        />
        <button type="button"
        onClick={()=>{if(theme === "light"){
          setTheme("dark")
        }
      else{
        setTheme("light")
      }}}
          className="ml-100">click me</button>
        <br />
        <label htmlFor={nameId}>Name:</label>
        <input
        ref={nameRef}
          type="text"
          value={name}
          id={nameId}
          onChange={(e) => {
            setName(e.target.value);
          }}
          placeholder=" Contact Name"
          className="w-100 border-2 ml-3 mt-4 rounded-2xl pl-3"
        />
        <br />
        <label htmlFor={numberId}>Number:</label>
        <input
          type="number"
          value={number}
          id={numberId}
          onChange={(e) => {
            setNumber(e.target.value);
          }}
          placeholder=" Contact Number"
          className="w-100 border-2 ml-3 mt-4 rounded-2xl pl-3"
        />
        <br />
        <label htmlFor={emailId}>Email:</label>
        <input
          type="email"
          value={email}
          id={emailId}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          placeholder=" Email"
          className="w-100 border-2 ml-3 mt-4 rounded-2xl pl-3"
        />
        <br />
        <button
          type="button"
          onClick={adddetails}
          className=" border-2 ml-180 mt-4 rounded-2xl p-3 "
        >
          Add Contact
        </button>
      </form>
      {searchname.trim() === "" ? <Display /> : <Displaysearches />}
</div>    </>
  );
}

export default App;
