const ROOMS = [
  {id: 1, name: 'Phòng Họp Sao Mai', capacity: 6, today: 3, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOjdDlxKH0GROYE4RI8DUPAMJ-nizF3gHKEAYdlfFyVheuvHXaFVEpAY0FO4BYBRYV3YNy88yEFhGMm06XFcEqA50exmeCsm4cfJeaQijq0ahvIwubMLwpXwb_bXpCF7ANLsT_IYcOEiU8dOxerypVMgSIwvg5UmuOu1SeE-rRh7JX3YlI5TSe8AAySXABh_6I32sul8lkHKLTxWoAL3faMLqgMWC25k0Xhep4-DgS-SIMNgRqHkzfK7_G1W1RUMk'},
  {id: 2, name: 'Phòng Hội Thảo Titan', capacity: 20, today: 5, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAo6TZdmR0bEgKvDmftsRFFz7o_GvjwjARDLBAG51xoMv7EkiAzDNHqtlz_zvkfZHbdBRFjw8KBX1k2WKFqNW6mg3hIdz90Tg0fFqmgtEeiQndV_ybPogFpOujbpPtYGGIK9F1XoUMz5z4rEqbZdm3BFOOnav35p4L5Bj7VH_YvyVbtbhHopfNk_q_QJVgqlF9BuqrclY75zbextW7wTsTaCM279THi-ce_B1lNpZwAjzKeCeJami4vQHpqx5WMlMQ'},
  {id: 3, name: 'Phòng Sáng Tạo', capacity: 12, today: 0, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2zWZOSKe-Pq1wj-mj0nQuNW_q3_18NFs_q3eVCRmYqFC6N6EoxxtM3Ge2po7eWSRtEe72z0uhrNIOEHwKw1Nw-iJdtvWv9gZp3I87lfpTBAKFLqvfGz-5O6ZWo2Z46w5Pa5_0jy7ZBn0TGxeu_1UMQX9BoqJ4ep3VJ19o3RLp0g89cud4Rru7h4EN76Y8qj9dSBe_a8fgRbF0HjFHQcn1qNb9ctLDOniGw0Xr8z4fARTEDbRFf_ChuN86FvAU8Hw'},
  {id: 4, name: 'Phòng Điều Hành', capacity: 8, today: 2, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDRhqKFz1iy14ebZNrvuXlL9IPHGrKMtiSGS0csI1xlq3ZgHAi5QAk8Xe7Rl5YXD2e5U9tevO3UB4hu4JbuIyTG9lkAa3uxUO-7udSRJPNfu9YbVVrmMHHvIAkez0vsNAmdsJaPmpkRZKbzeVEqSJYK7Q1z6omM422FtG4BiQD9qFIozW1houqgGsoZoBhn8b8InAUPsq7zMRbouzVkjtgAckfrJeareqBN9eIBfUQI8L3prtRxn9rAP-UMH6sOw1E'},
  {id: 5, name: 'Phòng Họp Nhanh', capacity: 4, today: 1, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDO1UQXIOYIWTF-9wdktcaaTNWkT0bbOYnVr4Lna8evxug7SZ6UOFApA7p9Sav3NkxX5Xbh8oOyhLdgC8tpYmTWSBjCxQQUOr3jnCs9PCt9sqMm1J3Qo6bRzQ6Md2zHIPLQHTGqf6EnbmZ3qGuHpkiiE1YlMRH8O1nsqFc8KvYPEgfckvoBG3q25tQiEo1dkRrUk1_d4WpQh_yc7IMUaaTaxLdEcTrzpm3NtYHVrxe7bqn81XjJ2916RN3V-YomAL0'},
  {id: 6, name: 'Phòng Tập Huấn', capacity: 30, today: 2, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCMwa289og45nirWv1lK1kM2RPX4KJuCEQMygEtcFozI6tF_zdCb6Q_8coDSqPDtm9fpHttU6-DCzgeP3y0h9rvNrJrcnHKgg95o4GL5xCYUGtPulg7iSDqRpgu9saLQmPn3bEOcgIg8ya6JgtS95wEaW3UUirkAyrkVxC1oe8in7TzbCOV13-8lzLjZBK_pEIN9hreeENh1l_Nv-9W6CpIaYskC-eEOJeHV-OVH_Wdk5px9Tf_eaZKxJJ7w_YkmiA'},
];

export default function Rooms({onBookRoom}) {
  return (
    <section aria-label="Danh sách phòng họp">
      <p className="rooms-subtitle">Chọn phòng họp phù hợp và đặt lịch nhanh chóng</p>
      <div className="room-grid">
        {ROOMS.map((room) => (
          <article key={room.id} className="room-card">
            <img className="room-image" src={room.image} alt={room.name} />
            <div className="room-card-info">
              <h2 className="room-name">{room.name}</h2>
              <p className="room-capacity">Sức chứa: {room.capacity} người</p>
              <p className="room-capacity">{room.today} lịch hôm nay</p>
            </div>
            <button type="button" className="btn-primary room-book-btn" onClick={() => onBookRoom(room.id)}>
              Đặt phòng này
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
