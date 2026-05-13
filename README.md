# TS Merge Arrays

O(n) 3-way merge algorithm implementation in TypeScript for combining sorted arrays without using built-in sort functions.

## Input Constraints
- **Collection 1**: Sorted Ascending
- **Collection 2**: Sorted Descending
- **Collection 3**: Sorted Ascending

---

## Setup & Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/wiiznu17/asc_array.git
   cd asc_array
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```

## Execution

To see the algorithm in action with sample data, run the execute script
```bash
npm run execute
```

## Testing

This project uses **Jest** for unit testing, covering various edge cases and violated input conditions.

### Run all tests
```bash
npm test
```

### Run tests with coverage report
```bash
npm run test:coverage
```

### Run tests in watch mode
```bash
npm run test:watch
```

---

## Algorithm
The implementation uses a **3-pointer approach** with **O(n)** time complexity. 

- It reads `collection_1` and `collection_3` from the beginning (index 0).
- It reads `collection_2` from the end (index `length - 1`) to treat it as an ascending sequence.
- In each iteration, it compares the current values from all three pointers and picks the minimum to push into the result array.
