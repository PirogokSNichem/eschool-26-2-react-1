function GiftSection({ isGift, giftNote, onChange }) {
  return (
    <div className="gift-section">
      <h3>Подарок</h3>

      <label>
        <input
          type="checkbox"
          checked={isGift}
          onChange={(event) =>
            onChange({ isGift: event.target.checked })
          }
        />

        Это подарок
      </label>

      {isGift && (
        <div>
          <label>
            Подпись на открытке:

            <textarea
              value={giftNote}
              onChange={(event) =>
                onChange({ giftNote: event.target.value })
              }
              placeholder="Введите текст открытки"
            />
          </label>
        </div>
      )}
    </div>
  );
}

export default GiftSection;