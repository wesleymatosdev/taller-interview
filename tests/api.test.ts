import { getUsers } from '../src/repository';
import { server } from '../src/server';
import { User } from '../src/types';

// getUsers
jest.mock('../src/repository', () => ({
  getUsers: jest.fn().mockResolvedValue([
    {
      id: 'aad3360b-9cf3-46f2-b062-3641fc8e9972',
      name: "John Doe",
      email: "email@email.com",
      age: 26
    },
    {
      id: 'aad3360b-9cf3-46f2-b062-aad3360b',
      name: "John Doe 2",
      email: "email@email.com",
      age: 26
    },
    {
      id: 'aad3360b-9cf3-46f2-b062-b062',
      name: "John Doe 3",
      email: "email@email.com",
      age: 26
    }
  ])
}))

describe('GraphQL API', () => {
  describe('getUser', () => {

    const query = `
      query GetUser($id: ID!) {
        getUser(id: $id){
          id
          email
          age
          name
        }
      }
    `

    it('getUser returns a user by ID', async () => {
      const result = await server.executeOperation({
        query, variables: { id: 'aad3360b-9cf3-46f2-b062-3641fc8e9972' }
      })

      const { data, errors } = (result.body as unknown as { singleResult: { data: { getUser: User | undefined }, errors: unknown[] | undefined } }).singleResult


      expect(data?.getUser).toEqual({
        id: 'aad3360b-9cf3-46f2-b062-3641fc8e9972',
        name: "John Doe",
        email: "email@email.com",
        age: 26
      })
      expect(errors).toBeUndefined()
    });

    it('getUser returns null for a non-existent user', async () => {
      const result = await server.executeOperation({
        query, variables: { id: 'asfasfadsadsad' }
      })

      const { data, errors } = (result.body as unknown as { singleResult: { data: { getUser: User | undefined }, errors: unknown[] | undefined } }).singleResult

      expect(data.getUser).toBeNull()
      expect(errors).toBeUndefined()
    });
  })

  describe('listUsers', () => {
    const query = `
      query {
        listUsers {
          id
          email
          age
          name
        }
      }
    `

    it('listUsers returns all users', async () => {
      const result = await server.executeOperation({
        query
      })

      const { data, errors } = (result.body as unknown as { singleResult: { data: { listUsers: User[] }, errors: unknown[] | undefined } }).singleResult

      expect(data.listUsers.length).toBe(3)
      expect(errors).toBeUndefined()
    });

    it('listUsers respects the limit argument',  async () => {
      const result = await server.executeOperation({
        query: `
          query {
            listUsers(limit: 1) {
              id
              email
              age
              name
            }
          }
        `
      })

      const { data, errors } = (result.body as unknown as { singleResult: { data: { listUsers: User[] }, errors: unknown[] | undefined } }).singleResult

      expect(data.listUsers.length).toBe(1)
      expect(errors).toBeUndefined()
    });

    it('query resolves within 100ms', async () => {
      const startTime = performance.now();

      const result = await server.executeOperation({
        query
      })

      const finish = performance.now()

      const { errors } = (result.body as unknown as { singleResult: { data: { listUsers: User[] }, errors: unknown[] | undefined } }).singleResult

      expect(errors).toBeUndefined()

      const diff = finish - startTime;

      expect(diff).toBeLessThan(100)
    });
  })

  it('querying a non-existent field returns an error', async () => {
    const result = await server.executeOperation({
      query: `
        query {
          nonExistentField {
            id
          }
        }
      `
    })

    const { data, errors } = (result.body as unknown as { singleResult: { data: unknown, errors: { message: string, locations: any[], extensions: { code: string } }[] | undefined } }).singleResult

    expect(data).toBeUndefined()
    expect(errors).toBeDefined()

    const [error] = errors!;

    expect(error?.message as string).toContain('Cannot query field "nonExistentField" on type "Query".')
  });
});
