import jwt from 'jsonwebtoken';

const key = ``;

// First, let's analyze the key
console.log('Key Analysis:');
console.log('--------------');
console.log('Key length:', key.length);
console.log('Contains BEGIN:', key.includes(''));

// Clean and format the key
const cleanKey = key
  .replace(/\n${
  cleanKey.match(/.{1,64}/g).join('\n')
}\n-----END EC PRIVATE KEY-----`;

console.log('\nFormatted key:');
console.log(formattedKey);

try {
  // Test signing
  const token = jwt.sign({
    test: true,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 300
  }, formattedKey, { algorithm: 'ES256' });
  
  console.log('\nSuccess! Generated token:', token.substring(0, 50) + '...');
  
  // Verify the token
  const verified = jwt.verify(token, formattedKey, { algorithms: ['ES256'] });
  console.log('Token verification successful!', verified);
  
} catch (error) {
  console.error('\nError:', error.message);
  process.exit(1);
} 