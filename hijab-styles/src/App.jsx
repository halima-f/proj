export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/styles/:id" element={<StyleDetail />} />
      </Routes>
    </BrowserRouter>
  )
}
