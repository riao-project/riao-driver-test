import 'jasmine';
import { ColumnType, Database } from '@riao/dbal';
import { TestDependencies } from '../../../dependency-injection';

export const jsonTest = (di: TestDependencies) =>
	describe('Data Types - JSON', () => {
		let db: Database;

		beforeAll(() => {
			db = di.db();
		});

		it('supports json column', async () => {
			const table = 'columns_json';

			const obj = {
				key: 'value',
				nested: {
					key: 'nested value',
					number: 42,
				},
			};

			await db.ddl.createTable({
				name: table,
				columns: [
					{
						type: ColumnType.JSON,
						name: 'json_val',
					},
				],
			});

			await db.query.insert({
				table,
				records: { json_val: JSON.stringify(obj) },
			});

			const records = await db.query.find({ table });

			// console.log('typeof returned: ', typeof records[0].json_val);
			// console.log('returned: ', records[0].json_val);

			let returnedObj;
			if (typeof records[0].json_val === 'string') {
				returnedObj = JSON.parse(records[0].json_val);
			}
			else {
				returnedObj = records[0].json_val;
			}

			expect(records.length).toEqual(1);
			expect(returnedObj).toEqual(obj);
		});
	});
