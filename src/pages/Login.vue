<script setup>
import {reactive, ref} from "vue";
import request from "../request/index.js";
import {ElMessage} from "element-plus";

const loginFormRef = ref()
const form = reactive({
  username: '',
  password: '',
})

const validUsername = (rule, value, callback) => {
  if (value === ''){
    callback(new Error('please input username'))
  } else {
    callback()
  }
}

const validPassword = (rule, value, callback) => {
  if (value === ''){
    callback(new Error('please input password'))
  } else {
    callback()
  }
}

const rules = reactive({
  username: [{ validator: validUsername, trigger: 'blur' }],
  password: [{ validator: validPassword, trigger: 'blur' }],
})

const submitForm = async (formEl) => {
  if (!formEl) return
  formEl.validate(async (valid) => {
    if (valid) {
      try {
        const resp = await request.post('/auth/login', form)
        if (resp.code === 200){
          const {token, role} = resp.data
          localStorage.setItem('token', token)
          localStorage.setItem('role', role)
          ElMessage.success('登录成功')
        } else {
          ElMessage.error(resp.message)
        }
      } catch (e) {
        ElMessage.error(e)
      }
    } else {
      console.log("submit error!")
    }
  })
}
</script>

<template>
  <el-row justify="space-evenly">
    <el-col :span="12">
      <el-form
          ref="loginFormRef"
          style="max-width: 600px"
          :model="form"
          :rules="rules"
      >
        <el-form-item label="username" prop="username">
          <el-input v-model="form.username"/>
        </el-form-item>
        <el-form-item label="password" prop="password">
          <el-input v-model="form.password" type="password" autocomplete="false"/>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="submitForm(loginFormRef)">
            Login
          </el-button>
        </el-form-item>
      </el-form>
    </el-col>
  </el-row>
</template>