export const BasicTypes = () => {
    const name: string = 'John';
    const age: number = 25;
    const isActive: boolean = true;
    const skills: string[] = ['React', 'Php', 'Laravel', 'Nodejs'];
    
    return (
        <>
            <h3>Tipos Basicos</h3>
            {name} {age} {isActive ? true : false}
            {skills.join(', ')}
        </>
    )
}