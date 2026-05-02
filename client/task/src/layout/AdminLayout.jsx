

export default function AdminLayout({ children }) {

  

  return (
    <div className="d-flex">
      
      <div className="bg-dark text-white p-3" style={{ width: "220px", height: "100vh" }}>
        <h4 className="text-center">Admin Panel</h4>
        <div className="d-flex justify-content-center mt-5" style={{cursor:"pointer"}}>

        <h6>Employee</h6>
        </div>
      </div>

      

      <div className="flex-grow-1 p-4">
        {children}
      </div>
    </div>
  );
}
