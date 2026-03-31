import './App.css'

//Component User hiển thị: Ảnh avatar, Họ và Tên, Đơn vị công tác, và nút "Xem chi tiết".
function User({ avatar, name, organization }) {
  return (
    <div className="user-card">
      <img src={avatar} className="avatar" alt={name} />
      <h3>{name}</h3>
      <p>{organization}</p>
      <button>Xem chi tiết</button>
    </div>
  )
}

function App() {
  //Component cha UserList để render 9 người dùng khác nhau.
  const users = [
    { id: 1, name: "Nguyễn Văn A", organization: "Công ty ABC", avatar: "https://i.pravatar.cc/150?img=1" },
    { id: 2, name: "Trần Thị B", organization: "Công ty XYZ", avatar: "https://i.pravatar.cc/150?img=2" },
    { id: 3, name: "Lê Văn C", organization: "FPT Software", avatar: "https://i.pravatar.cc/150?img=3" },
    { id: 4, name: "Hoàng Văn D", organization: "Viettel", avatar: "https://i.pravatar.cc/150?img=4" },
    { id: 5, name: "Phạm Thị E", organization: "VNPT", avatar: "https://i.pravatar.cc/150?img=5" },
    { id: 6, name: "Trịnh Văn F", organization: "Shopee", avatar: "https://i.pravatar.cc/150?img=6" },
    { id: 7, name: "Bùi Văn G", organization: "Tiki", avatar: "https://i.pravatar.cc/150?img=7" },
    { id: 8, name: "Ngô Văn H", organization: "Lazada", avatar: "https://i.pravatar.cc/150?img=8" },
    { id: 9, name: "Đỗ Thị I", organization: "Grab", avatar: "https://i.pravatar.cc/150?img=9" },
  ]

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ textAlign: "center" }}>Danh sách người dùng</h1>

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