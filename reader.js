import fs from 'fs';

export function readFileSyncWay(file) {
  const data = fs.readFileSync(file, 'utf8');
  return data;
}

export function readFileAsyncWay(file, callback) {
  fs.readFile(file, 'utf8', (err, data) => {
    if (err) {
      callback(err);
      return;
    }
    try {
      const parsed = JSON.parse(data);
      callback(parsed);
    } catch {
      callback(data); 
    }
  });
}
