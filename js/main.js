import { pinnedRepositories } from '../data/pinned-repos.js';

function loadGitHubRepos() {
    const container = document.getElementById('repo-container');

    if (!container) {
        return;
    }

    if (!pinnedRepositories.length) {
        const status = document.createElement('p');
        status.className = 'repo-status';
        status.textContent = 'No pinned projects are available.';
        container.appendChild(status);
        return;
    }

    const headingTag = container.closest('section') ? 'h3' : 'h2';
    for (const repository of pinnedRepositories) {
        container.appendChild(createRepositoryEntry(repository, headingTag));
    }
}

function createRepositoryEntry(repository, headingTag) {
    const entry = document.createElement('article');
    const heading = document.createElement(headingTag);
    const link = document.createElement('a');
    const description = document.createElement('p');
    const metadata = document.createElement('p');

    entry.className = 'repo';
    link.href = repository.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    // Let long names wrap at underscores without changing the copied text.
    for (const [index, word] of repository.name.split('_').entries()) {
        if (index) link.append('_', document.createElement('wbr'));
        link.append(word);
    }
    heading.className = 'repo-title';
    heading.appendChild(link);

    description.className = 'repo-description';
    description.textContent = repository.description || 'Public research and software project.';

    metadata.className = 'repo-meta';
    metadata.textContent = repository.language || 'Repository';

    if (repository.stars) {
        metadata.textContent += ' / ' + repository.stars + (repository.stars === 1 ? ' star' : ' stars');
    }

    entry.appendChild(heading);
    entry.appendChild(description);
    entry.appendChild(metadata);

    return entry;
}

loadGitHubRepos();
