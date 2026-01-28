import React from 'react';

interface DynamicTableProps {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
  placeholder?: string;
  helpText?: string;
  minRows?: number;
  maxRows?: number;
}

export const DynamicTable: React.FC<DynamicTableProps> = ({
  label,
  items,
  onChange,
  placeholder = 'Enter criterion...',
  helpText,
  minRows = 1,
  maxRows = 10,
}) => {
  const handleItemChange = (index: number, value: string) => {
    const newItems = [...items];
    newItems[index] = value;
    onChange(newItems);
  };

  const addRow = () => {
    if (items.length < maxRows) {
      onChange([...items, '']);
    }
  };

  const removeRow = (index: number) => {
    if (items.length > minRows) {
      const newItems = items.filter((_, i) => i !== index);
      onChange(newItems);
    }
  };

  return (
    <div className="mb-4">
      <p className="form-label">{label}</p>
      {helpText && <p className="help-text mb-2">{helpText}</p>}
      <div className="border border-gray-300 rounded-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-10">
                #
              </th>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Criterion
              </th>
              <th className="px-3 py-2 w-10"></th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {items.map((item, index) => (
              <tr key={index}>
                <td className="px-3 py-2 text-sm text-gray-500">{index + 1}.</td>
                <td className="px-3 py-2">
                  <input
                    type="text"
                    value={item}
                    onChange={(e) => handleItemChange(index, e.target.value)}
                    placeholder={index === 0 ? 'Age range:' : placeholder}
                    className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </td>
                <td className="px-3 py-2">
                  {items.length > minRows && (
                    <button
                      type="button"
                      onClick={() => removeRow(index)}
                      className="text-red-500 hover:text-red-700 text-sm"
                      title="Remove row"
                    >
                      &times;
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {items.length < maxRows && (
        <button
          type="button"
          onClick={addRow}
          className="mt-2 text-sm text-blue-600 hover:text-blue-800"
        >
          + Add row
        </button>
      )}
    </div>
  );
};
