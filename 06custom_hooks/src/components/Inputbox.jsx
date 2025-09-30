import React,{useId} from 'react';
function InputBox({   //this component is a input box that takes all the parts of the input box of out UI and className = default ntg
    label,
    amount, 
    onAmountChange,  //to control changes in amount state
    onCurrencyChange,  //to control changes in currency state
    currencyOption= [],   //
    selectCurrency= "usd",  //to select currency
    amountDisable =false,  
    currencyDisable =false,
    className="",
}) {
   const amountInputId =useId()

    return (
        <div className={`bg-white p-3 rounded-lg text-sm flex ${className}`}>       
            <div className="w-1/2">


                <label  htmlFor={amountInputId}
                className="text-black/40 mb-2 inline-block">
                    {label}  {/**/} {/*.....1.......takes input from user*/}
                </label>

    
                <input
                    id={amountInputId}
                    className="outline-none w-full bg-transparent py-1.5"
                    type="number"
                    placeholder="Amount"
                    disabled = {amountDisable}     // ......2......checks whether input field is enabled or disabled 
                    value ={amount}               //amount entered by user
                    onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}           //...3...onchange fires an event which calls a method .the && syntax first checks if onAmount.. is available or not first and calls it if available
                />
            </div>
            <div className="w-1/2 flex flex-wrap justify-end text-right">
                <p className="text-black/40 mb-2 w-full">Currency Type</p>

                 {/*..........3.............*/}
                <select
                    className="rounded-lg px-1 py-1 bg-gray-100 cursor-pointer outline-none"
                    value = {selectCurrency}     //to select among multiple currencies
                    onChange={(e)=> onCurrencyChange && onCurrencyChange(e.target.value)}
                    disabled={currencyDisable}
                >


                   {currencyOption.map((currency) =>(
                     <option key={currency} value={currency}>                {/*for loops it's better to use keys*/}
                            {currency}
                        </option>
                    )) }
                
                </select>
            </div>
        </div>
    );
}

export default InputBox;