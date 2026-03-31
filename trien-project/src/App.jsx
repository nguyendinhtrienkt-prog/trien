import "./App.css"

// Component User
function User({ avatar, name, organization }) {
  return (
    <div className="user-card">
      <img src={avatar} alt={name} className="avatar" />
      <h3>{name}</h3>
      <p>{organization}</p>
      <button>Xem chi tiết</button>
    </div>
  )
}

function App() {

  const users = [
    { id: 1, name: "Lương Ngọc Thuận", organization: "Samsung", avatar: "/Img/Thuan.jpg" },
    { id: 2, name: "Trần Minh Hiếu", organization: "Oppo", avatar: "/Img/Hieu.jpg" },
    { id: 3, name: "Nguyễn Nguyên Đức", organization: "FPT", avatar: "/Img/Duc.jpg" },
    { id: 4, name: "Lưu Thị Ngọc Lành", organization: "Viettel", avatar: "/Img/Lanh.jpg" },
    { id: 5, name: "A Tuấn Hưng", organization: "VNPT", avatar: "/Img/Hung.jpg" },
    { id: 6, name: "Rơ Châm Vụ", organization: "Shopee", avatar: "/Img/Vu.jpg" },
    { id: 7, name: "Đinh Thanh Bình", organization: "Tiki", avatar: "/Img/Binh.jpg" },
    { id: 8, name: "Trương Gia Huy", organization: "Lazada", avatar: "/Img/Huy.jpg" },
    { id: 9, name: "Nguyễn Hoàng Nam", organization: "Grab", avatar: "/Img/Nam.jpg" },
  ]

  return (
    <div className="container">
      <h1>Danh sách người dùng</h1>

      <div className="user-list">
        {users.map((user) => (
          <User
            key={user.id}
            avatar={user.avatar}
            name={user.name}
            organization={user.organization}
          />
        ))}
      </div>
    </div>
  )
}

export default App