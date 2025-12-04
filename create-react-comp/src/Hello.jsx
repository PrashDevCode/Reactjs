function Hello() {

    let myName='Prashant';
    let number=111;
    let fullname = () => {
        return 'Prashant Kr. Singh';
    } 

    return <p>Message no. {number},  Hello this is the future speaking. I am your master {fullname()}</p> 
} 

export default Hello; 