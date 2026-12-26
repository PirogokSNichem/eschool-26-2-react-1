function DeliveryOptions({ delivery, onChange }) {
  return (
    <div className="delivery-options">
      <h3>Способ получения</h3>

      <label>
        Способ доставки:

        <select
          value={delivery.method}
          onChange={(event) =>
            onChange({ method: event.target.value })
          }
        >
          <option value="pickup">Самовывоз</option>
          <option value="courier">Курьер</option>
        </select>
      </label>

      {delivery.method === 'courier' && (
        <div className="delivery-fields">
          <label>
            Адрес доставки:

            <input
              type="text"
              value={delivery.address}
              onChange={(event) =>
                onChange({ address: event.target.value })
              }
              placeholder="Введите адрес"
            />
          </label>

          <label>
            <input
              type="checkbox"
              checked={delivery.giftWrap}
              onChange={(event) =>
                onChange({ giftWrap: event.target.checked })
              }
            />

            Подарочная упаковка (+100 руб.)
          </label>
        </div>
      )}

      {delivery.method === 'pickup' && (
        <div className="delivery-fields">
          <label>
            Пункт выдачи:

            <select
              value={delivery.point}
              onChange={(event) =>
                onChange({ point: event.target.value })
              }
            >
              <option value="Пункт выдачи №1">
                Пункт выдачи №1
              </option>

              <option value="Пункт выдачи №2">
                Пункт выдачи №2
              </option>

              <option value="Пункт выдачи №3">
                Пункт выдачи №3
              </option>
            </select>
          </label>
        </div>
      )}
    </div>
  );
}

export default DeliveryOptions;