import React, { useCallback, useMemo, useState } from 'react';

export default function FilteredList() {
  const [nameMan, setNameMan] = useState([
    {
      id: 1,
      name: 'John',
    },
    {
      id: 2,
      name: 'Maks',
    },
    {
      id: 3,
      name: 'Danil',
    },
  ]);

  console.log(nameMan);

  const [searh, setSearch] = useState('');
  console.log(searh);

  const filterName = useMemo(() => {
    return nameMan.filter((item) => {
      item.name.toLowerCase().includes(searh.toLowerCase());
    });
  }, [nameMan, searh]);

  const addName = useCallback(() => {
    setNameMan((prev) => [...prev, { id: prev.id + 1, name: 'Maks' }]);
  }, [setNameMan]);

  return (
    <div>
      <input value={searh} onChange={(e) => setSearch(e.target.value)} type="text" />
      <button onClick={addName}>add</button>

      <ul>
        {filterName.map((el) => (
          <li key={el.id}>{el.name}</li>
        ))}
      </ul>
    </div>
  );
}
