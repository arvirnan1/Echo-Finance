import { test, expect } from '@playwright/test'

test.describe('Smoke Tests', () => {
  test('homepage loads without errors', async ({ page }) => {
    const errors: string[] = []
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text())
      }
    })

    await page.goto('/')
    await expect(page).toHaveTitle(/Echo Finance/)
    await expect(page.locator('header')).toBeVisible()
    await expect(page.locator('footer')).toBeVisible()
    
    expect(errors.filter(e => !e.includes('favicon'))).toHaveLength(0)
  })

  test('tools page loads', async ({ page }) => {
    await page.goto('/tools')
    await expect(page.getByRole('heading', { name: /tools/i })).toBeVisible()
  })

  test('learn page loads', async ({ page }) => {
    await page.goto('/learn')
    await expect(page.getByRole('heading', { name: /learn/i })).toBeVisible()
  })

  test('playbooks page loads', async ({ page }) => {
    await page.goto('/playbooks')
    await expect(page.getByRole('heading', { name: /playbook/i })).toBeVisible()
  })

  test('methodology page loads', async ({ page }) => {
    await page.goto('/methodology')
    await expect(page.getByRole('heading', { name: /methodology/i })).toBeVisible()
  })
})

test.describe('Calculator Tests', () => {
  test('budget-split calculator works', async ({ page }) => {
    await page.goto('/tools/budget-split')
    
    const incomeInput = page.getByLabel(/monthly income/i)
    await incomeInput.fill('5000')
    
    await expect(page.getByText(/needs/i)).toBeVisible()
  })

  test('emergency-fund calculator works', async ({ page }) => {
    await page.goto('/tools/emergency-fund')
    
    const spendInput = page.getByLabel(/essential/i)
    await spendInput.fill('3000')
    
    await expect(page.getByText(/target/i)).toBeVisible()
  })

  test('debt-payoff calculator works', async ({ page }) => {
    await page.goto('/tools/debt-payoff')
    
    const balanceInput = page.getByLabel(/balance/i)
    await balanceInput.fill('5000')
    
    await expect(page.getByText(/interest/i)).toBeVisible()
  })

  test('savings-growth calculator works', async ({ page }) => {
    await page.goto('/tools/savings-growth')
    
    const initialInput = page.getByLabel(/initial/i)
    await initialInput.fill('10000')
    
    await expect(page.getByText(/projection/i)).toBeVisible()
  })

  test('retirement-target calculator works', async ({ page }) => {
    await page.goto('/tools/retirement-target')
    
    const ageInput = page.getByLabel(/current age/i)
    await ageInput.fill('30')
    
    await expect(page.getByText(/retirement/i)).toBeVisible()
  })

  test('loan-payment calculator works', async ({ page }) => {
    await page.goto('/tools/loan-payment')
    
    const principalInput = page.getByLabel(/principal/i)
    await principalInput.fill('300000')
    
    await expect(page.getByText(/monthly/i)).toBeVisible()
  })
})

test.describe('Navigation Tests', () => {
  test('header navigation works', async ({ page }) => {
    await page.goto('/')
    
    await page.getByRole('link', { name: /tools/i }).first().click()
    await expect(page).toHaveURL(/\/tools/)
    
    await page.getByRole('link', { name: /learn/i }).first().click()
    await expect(page).toHaveURL(/\/learn/)
  })

  test('footer links work', async ({ page }) => {
    await page.goto('/')
    
    const methodologyLink = page.locator('footer a[href="/methodology"]')
    await methodologyLink.click()
    await expect(page).toHaveURL(/\/methodology/)
  })
})

test.describe('Responsive Tests', () => {
  test('mobile view renders correctly', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('/')
    
    const mobileMenu = page.locator('[aria-label="menu"]').or(page.locator('button').first())
    await expect(mobileMenu).toBeVisible()
  })

  test('tablet view renders correctly', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 })
    await page.goto('/tools')
    await expect(page.locator('main')).toBeVisible()
  })
})