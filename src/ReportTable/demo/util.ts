import { QueryData } from '../adapter/antd-preset/types';

export const delay = (time: number) =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve(undefined);
    }, time);
  });

const mockData1 = [
  {
    key: 1,
    id: 1,
    code: 'Alpha',
    name: 'Alice',
    age: 13,
    gender: 'girl',
    article: "Alice and Bob: A History Of The World's Most Famous Couple",
  },
  {
    key: 2,
    id: 2,
    code: 'Beta',
    name: 'Bob',
    age: 14,
    gender: 'boy',
    article: "Alice and Bob: A History Of The World's Most Famous Couple",
    // children: [
    //   {
    //     id: 1,
    //     code: 'RSA',
    //     name: 'BoRivestb',
    //     age: 14,
    //     gender: 'boy',
    //     article:
    //       'A Method of Obtaining Digital Signatures and Public-Key Cryptosystems',
    //   },
    //   {
    //     id: 2,
    //     code: 'RSA',
    //     name: 'Shamir',
    //     age: 14,
    //     gender: 'boy',
    //     article:
    //       'A Method of Obtaining Digital Signatures and Public-Key Cryptosystems',
    //   },
    //   {
    //     id: 3,
    //     code: 'RSA',
    //     name: 'Adleman',
    //     age: 14,
    //     gender: 'boy',
    //     article:
    //       'A Method of Obtaining Digital Signatures and Public-Key Cryptosystems',
    //   },
    // ],
  },
  {
    key: 3,
    id: 3,
    code: 'Gamma',
    name: 'Carol',
    age: 15,
    gender: 'girl',
    article: "Alice and Bob: A History Of The World's Most Famous Couple",
    // children: [
    //   {
    //     id: 3,
    //     code: 'Gamma',
    //     name: 'Carol',
    //     age: 15,
    //     gender: 'girl',
    //     article: "Alice and Bob: A History Of The World's Most Famous Couple",
    //     children: [
    //       {
    //         id: 3,
    //         code: 'Gamma',
    //         name: 'Carol',
    //         age: 15,
    //         gender: 'girl',
    //         article:
    //           "Alice and Bob: A History Of The World's Most Famous Couple",
    //       },
    //     ],
    //   },
    // ],
  },
  {
    key: 4,
    id: 4,
    code: 'Delta',
    name: 'Dave',
    age: 16,
    gender: 'boy',
    article: "Alice and Bob: A History Of The World's Most Famous Couple",
  },
];

const getRandomNumber = (min: number, max: number) => {
  return Math.floor(Math.random() * (max - min)) + 1;
};

const extendArray = (originalArr: any[]) => {
  const res = [];
  for (let i = 0; i < 100; i++) {
    const index = getRandomNumber(0, originalArr.length);
    res.push({
      ...originalArr[index - 1],
      id: i,
      key: i,
    });
  }
  return res;
};

export const DATA_SOURCE_TOTAL = 100;

export const getDataSource = async (query?: QueryData) => {
  const { id, code, name, gender, page = 1, pageSize = 10 } = query || {};
  let target = mockData1;
  if (id) {
    target = mockData1.filter((_) => _.id === id);
  }
  if (code) {
    target = mockData1.filter((_) => _.code === code);
  }
  if (name) {
    target = mockData1.filter((_) => _.name === name);
  }
  if (gender) {
    target = mockData1.filter((_) => _.gender === gender);
  }
  await delay(1000);
  return {
    list: extendArray(target).slice((page - 1) * pageSize, page * pageSize),
    totalCount: DATA_SOURCE_TOTAL,
  };
};
