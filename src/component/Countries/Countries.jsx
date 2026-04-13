import React, { use } from 'react';

const Countries = ({countriesPromise}) => {
    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;
    // console.log(countriesData);
    console.log(countries);
    
    return (
        <div>
            <h1>React World on The Go....</h1>
        </div>
    );
};

export default Countries;