import { use } from 'react';
export default function users({fetchUsers}){
    const musers = use(fetchUsers);
    console.log(musers);
    return(
        <div className='card'>
            <h1>Users:{musers.length}</h1>
        </div>
    )
}