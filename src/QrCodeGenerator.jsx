import {useState} from 'react';
import {QRCodeSVG} from 'qrcode.react';

import './stile.css'

export const QrCodeGenerator = () => {

    const [value, setValue] = useState('');
    const [result, setResult] = useState('');

    const onClickHandler = () => {
        setResult(value);
        setValue('');
    };

    const onChangeHandler = (event) => {
        setValue(event.target.value);
        setResult('');
    };

    return (
        <div class="container">
            

               <input 
                    placeholder="Add text"
                    type="text" 
                    value={value} 
                    onChange={onChangeHandler} 
                    
                /> 


              <button type="button" onClick={onClickHandler}>
                    Create QR
                </button>  

            <div>
               {result !== '' && (
                    <QRCodeSVG value={result} size={200} />
                )} 
            </div>

            
        </div>
    )
}

