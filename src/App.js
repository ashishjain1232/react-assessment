import './App.css';
import { useState } from 'react';

function App() {
  // states
  const [string, setString] = useState("");
  const [k, setK] = useState("");
  const [output, setOutput] = useState("");

  // Logic
  const longestSubstringWithKDistinct = (s,k) => {
    let left = 0, maxLen = 0;
    const map = new Map();

    for (let right = 0; right < s.length; right ++) {
      console.log("in for loop")
      const char = s[right];
      map.set(char, (map.get(char) || 0) + 1);

      while (map.size > k) {
        // Code not reaching the return, stuck in the while loop.
        console.log("inside while:", map.size)
        const leftChar = s[left];
        map.set(leftChar, map.get(leftChar) - 1);

        if (map.get(leftChar === 0)) {
          map.delete(leftChar);
        }
        left++;
      }
      maxLen = Math.max(maxLen, right - left + 1);
      console.log(maxLen)
    }
    console.log(maxLen) 
    return maxLen
  }

  const handleExecute = () => {
    if (string && k > 0) {
      console.log("in if execute")
      const result = longestSubstringWithKDistinct(string, parseInt(k))
      console.log(result)
      setOutput(result);
    } else {
      console.log("in else execute")
      setOutput(0)
    }
  }


  return (
    <div className="App">
      <h4>Select Problem</h4>
      <select>
        <option>1. Longest Substring with K Distinct Characters</option>
      </select>

      <div className='example'>
        <h2>Longest Subtring with K Distinct Characters</h2>
        <p>Find the length of the longest substring that contains at most k distinct characters</p>
        <div>
          <h4>Examples</h4>
          <button>Example 1</button>
          <button>Example 2</button>
          <button>Example 3</button>
        </div>

        <div className='string'>
          <label>String (s)</label>
          <input type='text' placeholder='eceba' value={string} onChange={(e) => setString(e.target.value)}/>
        </div>

        <div className='string'>
          <label>K (distinct characters)</label>
          <input type='text' placeholder='2' value={k} onChange={(e) => setK(e.target.value)}/>
        </div>

        <button onClick={handleExecute}>Execute</button>

        <div className='output'>
          <h3>Output:</h3> 
          <h1>{output}</h1>
        </div>

      </div>
    </div>
  );
}

export default App;
