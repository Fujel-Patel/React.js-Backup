const Components = ({children = <h1>hat bc</h1>, color="yellow"}) => {

    return(
        <>
            <div style={{color:color, border:"5px solid black", width:"300px"}}>
                {children}
            </div>
        </>
    )
}

export default Components;