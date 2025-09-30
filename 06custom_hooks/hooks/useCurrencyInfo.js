import { useEffect , useState} from "react";

//......1.....the usecurrency takes a currency prop and 
function useCurrencyInfo(currency){
    const [data, setData] = useState({})  //.....3...........data is used to hold response(the object from APi), empty if nothing is fetched 
//we need to fetch when smth chages,the hook used for this is useEffect


useEffect(()=>{            //......2.............the fetch() receives data in the form of string so first it is converted to json .then(callback_function) is used for chaining
    fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies.json`)
    .then((res)=>res.json())            //after obtaining a response convert it to json 
    .then((res)=>setData(res[currency]))    //the currency in Url decides which currency to show

},[currency])  //dependency os currency(we want to re-render when currency changes)


console.log(data);
return data ;
}

export default useCurrencyInfo;

//this custom hook returns the entire method like useState so that we can take data