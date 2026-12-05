(() => {
  const root = document.getElementById('pk-compact-portfolio');
  const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
  const menuToggle = root.querySelector('.pk-menu-toggle');
  const pager = root.querySelectorAll('[data-tab-step]');
  const projectList = root.querySelector('#pk-project-list');
  const projectHeading = root.querySelector('#pk-project-heading');
  const projectListTitle = projectHeading.textContent;
  const projectBack = root.querySelector('.pk-project-back');
  let activeIndex = 0;
  let openProject;

  function selectTab(selected) {
    activeIndex = tabs.indexOf(selected);
    menuToggle.setAttribute('aria-label', `Sections: ${selected.textContent.trim()}`);
    for (const tab of tabs) {
      const active = tab === selected;
      tab.setAttribute('aria-selected', String(active));
      root.querySelector(`#${tab.getAttribute('aria-controls')}`).hidden = !active;
    }
    for (const button of pager) {
      const step = Number(button.dataset.tabStep);
      const target = tabs[activeIndex + step];
      button.hidden = !target;
      if (target) {
        const label = target.textContent.trim();
        button.textContent = step < 0 ? `← ${label}` : `${label} →`;
      }
    }
  }

  function navigateTo(tab) {
    selectTab(tab);
    menuToggle.setAttribute('aria-expanded', 'false');
    const focusTarget = menuToggle.offsetWidth ? menuToggle : tab;
    focusTarget.focus();
  }

  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
  });

  root.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuToggle.offsetWidth && menuToggle.getAttribute('aria-expanded') === 'true') {
      event.preventDefault();
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.focus();
    }
  });

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => navigateTo(tab));
    tab.addEventListener('keydown', (event) => {
      const destinations = {
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1
      };
      const next = destinations[event.key];
      if (typeof next !== 'number') return;
      event.preventDefault();
      selectTab(tabs[next]);
      tabs[next].focus();
    });
  });

  for (const button of pager) {
    button.addEventListener('click', () => {
      const target = tabs[activeIndex + Number(button.dataset.tabStep)];
      if (target) {
        navigateTo(target);
      }
    });
  }

  for (const button of projectList.querySelectorAll('.pk-project-name')) {
    const project = root.querySelector(`#${button.getAttribute('aria-controls')}`);
    button.addEventListener('click', () => {
      openProject = { button, project };
      projectList.hidden = true;
      project.hidden = false;
      projectHeading.textContent = button.textContent;
      projectBack.hidden = false;
      projectHeading.focus();
    });
  }

  projectBack.addEventListener('click', () => {
    if (!openProject) return;
    openProject.project.hidden = true;
    projectList.hidden = false;
    projectHeading.textContent = projectListTitle;
    projectBack.hidden = true;
    openProject.button.focus();
    openProject = undefined;
  });

  const architectureObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      entry.target.classList.toggle('is-visible', entry.isIntersecting);
    }
  }, { threshold: .15 });

  for (const diagram of root.querySelectorAll('.pk-architecture-diagram')) {
    diagram.querySelectorAll('li').forEach((step, index) => {
      step.style.setProperty('--pk-step', index);
    });
    architectureObserver.observe(diagram);
  }
})();
