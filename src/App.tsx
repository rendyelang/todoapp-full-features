

  return (
    <div className='bg-[#EEEEEE] min-h-screen font-poppins flex flex-col'>
      <Navbar />
      <div className="flex-1">
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path='/create-todo' element={<CreateTodo />} />
          </Routes>
        </Router>
      </div>
      <Footer />
    </div>
  )
}
export default App
