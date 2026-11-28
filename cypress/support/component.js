import '@cypress/code-coverage/support';
import './commands';
import { mount } from 'cypress/react18';
import '../../src/styles/variables.css';
import '../../src/styles/global.css';

Cypress.Commands.add('mount', mount);
