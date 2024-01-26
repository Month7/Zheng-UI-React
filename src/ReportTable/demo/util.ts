import { QueryData } from "../src/adapter/antd-preset/types";

export const delay = (time: number) => new Promise((resolve) => {
  setTimeout(() => {
    resolve(undefined);
  }, time);
})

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
]

export const getDataSource = async (query: QueryData) => {
  const { id, code, name } = query;
  let target = mockData1;
  if (id) {
    target = mockData1.filter(_ => _.id === id);
  }
  if (code) {
    target = mockData1.filter(_ => _.code === code);
  }
  if (name) {
    target = mockData1.filter(_ => _.name === name);
  }
  await delay(1000);
  return {
    list: target,
    totalCount: target.length
  }
}