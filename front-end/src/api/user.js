const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

/**
 * Update user profile details
 * @param {Object} userData - { id, name, mail }
 */
export async function updateUserProfile({ id, name, mail }) {
	const endpoint = `${BASE_URL}/api/users/update`;
	const response = await fetch(endpoint, {
		method: 'PUT',
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify({ id, name, mail })
	});
	const data = await response.json().catch(() => null);
	return { ok: response.ok, status: response.status, data };
}


export async function getUserData(userId) {
	const endpoint = `${BASE_URL}/api/users/${userId}`;
	const response = await fetch(endpoint, {
		method: 'GET',
		headers: {
			'Content-Type': 'application/json'
		}
	});
	const data = await response.json().catch(() => null);
	return { ok: response.ok, status: response.status, data };
}


export async function getUserConfig(userId) {
	const endpoint = `${BASE_URL}/api/users/${userId}/config`;
	const response = await fetch(endpoint, {
		method: 'GET',
		headers: {
			'Content-Type': 'application/json'
		}
	});
	const data = await response.json().catch(() => null);
	return { ok: response.ok, status: response.status, data };
}

export async function updateUserConfig(userId, config) {
	const endpoint = `${BASE_URL}/api/users/${userId}/config`;
	const response = await fetch(endpoint, {
		method: 'PUT',
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify({ config })
	});
	const data = await response.json().catch(() => null);
	return { ok: response.ok, status: response.status, data };
}
