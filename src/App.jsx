import { useState } from 'react';
import WelcomeMessage from './hello';
import GoodBye from './goodbye';
import TextInput from './forms';
import ModeToggle from './modeToggle'
import ShowMessage from './showMessage'
import Listing from './Listing'

function App() {
    const [name, setName] = useState('');
    const [date, setDate] = useState('');
    const user = { name, date };

    return (
        // <>
        //     <Listing />
        // </>
        <>
            <ModeToggle />
            <ShowMessage />
            <TextInput value={name} setValue={setName} type="text" />
            <TextInput value={date} setValue={setDate} type="date" />
            <WelcomeMessage user={user} />
            <GoodBye />
        </>
    );
}

export default App;
