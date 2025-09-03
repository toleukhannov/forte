type RequestType = {
  id: number;
  text: string;
  author: string;
  status: 'approved' | 'deleted' | 'new';
}

type dataType = {
  id: number,
  title: string,
  requests: RequestType[];
}


export const TAB_DATA: dataType[] = [
  {
    id: 0,
    title: 'Новые заявки',
    requests: [
      {
        id: 124581,
        text: 'Text of request',
        author: 'Test',
        status: 'new',
      },
      {
        id: 124582,
        text: 'Text of request',
        author: 'Test',
        status: 'new',
      },
      {
        id: 124583,
        text: 'Text of request',
        author: 'Test',
        status: 'new',
      },
    ]
  },
  {
    id: 1,
    title: 'Отклоненные',
    requests: []
  }
];
